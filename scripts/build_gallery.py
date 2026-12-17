#!/usr/bin/env python3
"""Build a local, browsable gallery.

Thumbnails and index.html are written to ./gallery/, which is gitignored:
the gallery is a local browsing aid, not part of the published archive.

    python3 scripts/build_gallery.py            # 420px thumbs, 10 workers
    python3 scripts/build_gallery.py --size 640
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor
from functools import partial
from pathlib import Path

from PIL import Image, ImageOps

try:
    from pillow_heif import register_heif_opener
except ImportError:
    pass
else:
    register_heif_opener()

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "gallery")
THUMBS = os.path.join(OUT, "thumbs")
UI = Path(__file__).parent / "gallery_ui"
IMAGE_EXT = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"}
SIZE = 420


def collect() -> list[str]:
    files = []
    for dp, dn, fs in os.walk(ROOT):
        dn[:] = [d for d in dn if not d.startswith(".") and d != "gallery"]
        for f in fs:
            if os.path.splitext(f)[1].lower() in IMAGE_EXT:
                files.append(os.path.relpath(os.path.join(dp, f), ROOT))
    return sorted(files)


def _open(src: str):
    """Pillow first; on macOS fall back to sips for HEIC/HEIF."""
    try:
        return Image.open(src), None
    except Exception:
        if sys.platform != "darwin":
            raise
        tmp = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False).name
        try:
            subprocess.run(["sips", "-s", "format", "jpeg", src, "--out", tmp],
                           check=True, capture_output=True)
            return Image.open(tmp), tmp
        except Exception:
            os.unlink(tmp)
            raise


def make_thumb(rel: str, size: int) -> dict | None:
    tmp = None
    try:
        src = os.path.join(ROOT, rel)
        name = hashlib.md5(rel.encode()).hexdigest()[:16] + ".webp"
        dst = os.path.join(THUMBS, name)
        im, tmp = _open(src)
        with im:
            ImageOps.exif_transpose(im, in_place=True)
            w, h = im.size
            im.thumbnail((size, size), Image.LANCZOS)
            im.convert("RGB").save(dst, "WEBP", quality=80, method=4)
        with open(src, "rb") as original:
            fingerprint = hashlib.file_digest(original, "sha256").hexdigest()
            byte_count = os.fstat(original.fileno()).st_size
        return {"p": rel, "t": name, "w": w, "h": h, "b": byte_count, "sha": fingerprint}
    except Exception as exc:
        print(f"Skipping {rel}: {exc}", file=sys.stderr)
        return None
    finally:
        if tmp:
            os.unlink(tmp)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--size", type=int, default=SIZE)
    ap.add_argument("--workers", type=int, default=os.cpu_count() or 4)
    ap.add_argument("--originals-url", default="../", help="Base URL for full-size images")
    args = ap.parse_args()
    os.makedirs(THUMBS, exist_ok=True)
    files = collect()
    print(f"{len(files)} images → {OUT}")
    rows = []
    with ProcessPoolExecutor(max_workers=args.workers) as ex:
        worker = partial(make_thumb, size=args.size)
        for i, r in enumerate(ex.map(worker, files, chunksize=16), 1):
            if r:
                rows.append(r)
            if i % 250 == 0:
                print(f"  {i}/{len(files)}")
    catalog = json.dumps({"base": args.originals_url, "wallpapers": rows},
                         ensure_ascii=False, separators=(",", ":"))
    values = {
        "CATALOG": catalog.replace("<", "\\u003c"),
        "STYLE": (UI / "gallery.css").read_text(encoding="utf-8"),
        "SCRIPT": (UI / "gallery.js").read_text(encoding="utf-8"),
    }
    template = (UI / "index.html").read_text(encoding="utf-8")
    page = re.sub(r"@@(CATALOG|STYLE|SCRIPT)@@", lambda m: values[m[1]], template)
    with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as fh:
        fh.write(page)
    print(f"done: {len(rows)} thumbnails → gallery/index.html")


if __name__ == "__main__":
    main()
