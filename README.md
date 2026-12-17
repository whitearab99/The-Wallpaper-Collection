# The Wallpaper Collection

<p align="center">
  <strong>Eight years of desktop taste — one repo. ~6.1 GiB of media. 2,789 images + 18 videos. 29 flat shelves, zero subfolders.</strong>
</p>

<p align="center">
  <a href="https://github.com/MilesCorporate/The-Wallpaper-Collection/stargazers"><img src="https://img.shields.io/github/stars/MilesCorporate/The-Wallpaper-Collection?style=for-the-badge&logo=github&label=Stars&color=ffcc00" alt="GitHub stars"></a>
  <a href="https://github.com/MilesCorporate/The-Wallpaper-Collection/network/members"><img src="https://img.shields.io/github/forks/MilesCorporate/The-Wallpaper-Collection?style=for-the-badge&logo=github&label=Forks&color=4078c0" alt="GitHub forks"></a>
  <img src="https://img.shields.io/badge/images-2%2C789-blue?style=for-the-badge" alt="2789 images">
  <img src="https://img.shields.io/badge/size-6.1%20GiB-9b59b6?style=for-the-badge" alt="6.1 GiB media">
  <img src="https://img.shields.io/badge/folders-29-2ecc71?style=for-the-badge" alt="29 folders">
  <img src="https://img.shields.io/badge/depth-1%20level-e67e22?style=for-the-badge" alt="One folder level">
</p>

<p align="center">
  <a href="https://github.com/MilesCorporate/The-Wallpaper-Collection"><img src="https://img.shields.io/badge/⭐_Star_this_repo-ff4785?style=for-the-badge&logo=github" alt="Star"></a>
  <a href="https://github.com/MilesCorporate/The-Wallpaper-Collection/fork"><img src="https://img.shields.io/badge/🍴_Fork_&_own_it-24292f?style=for-the-badge&logo=github" alt="Fork"></a>
</p>

<p align="center">
  <a href="#get-it-in-30-seconds">Quick start</a> · <a href="#flat-by-design">Flat layout</a> · <a href="#starter-packs">Starter packs</a> · <a href="#star--fork--why-it-matters">Why Star / Fork</a> · <a href="MIGRATION.md">Migration</a>
</p>

> [!IMPORTANT]
> **2026-11-20 · New shelf: `GTAVI_Artwork_Wallpapers` — 146 images, flattened on arrival.**
> The **Grand Theft Auto VI** artwork drop (Rockstar's official key art, postcards, album art, posters) arrived as **29 nested folders**. They were flattened into the shelf's top level, so it is now a **29th one-level shelf** — **19 sets in all six format cuts** (`landscape` 3840×2160, `portrait` 2160×3840, `phone` 2160×4800, `tablet` 3840×3840, `square` 2160×2160, `ultrawide` 5120×2160), `Jason_and_Lucia_02` with a second phone cut, **6 `*_With_Logos` variants** in three cuts each, the album cover, and 4 print-size posters up to 5775×7900.
>
> **2026-10-28 · Every shelf is now exactly one level deep — `Folder/image.jpg`, no subfolders inside any of them.**
> **804 files** moved up out of **68 nested folders**; **78 subfolders** are gone, **7 byte-identical duplicates** collapsed, **0 unique images lost**. **Why:** the macOS wallpaper pane only reads the folder you point at — it does not walk into subfolders, so a folder-of-folders shows an empty shelf. Now *System Settings → Wallpaper → Add Folder…* → pick any of the **29 shelves** and every image inside appears.

> [!NOTE]
> **2026-10-21 · History was rewritten.** Every old commit and tag now has a new SHA and ~480 files moved (`*.png` → `*.webp`; new `Phone Wallpapers/`, `Social Assets/`, `Ultrawide Wallpapers/` lanes). A clone or fork from before that date must be re-cloned — see **[MIGRATION.md](MIGRATION.md)**.

---

> **Enjoying this archive?** A **Star** helps others discover it on GitHub. A **Fork** saves the entire museum to your account — your backup, your remix, your PRs welcome.  

---

<a id="english"></a>

## Your screen deserves better than a search result

Most wallpaper repos are a dump of random downloads — mislabeled files, duplicate resolutions, no story. **The Wallpaper Collection** is the opposite: a **personal museum** built since **2018**, organized into **29 top-level shelves** whose only job is to be *selectable*: one folder, one vibe, every image directly inside it.

Clone it once. Browse by mood, device, or era. Stop hunting the same Unsplash tab every Monday.

**If this repo saves you even one afternoon of searching — [leave a star](https://github.com/MilesCorporate/The-Wallpaper-Collection/stargazers).** It costs nothing. It helps this project reach the next person who needs it.

---

<a id="get-it-in-30-seconds"></a>

## Get it in 30 seconds

| Action | What to do |
|--------|------------|
| **Bookmark** | [**Star the repo**](https://github.com/MilesCorporate/The-Wallpaper-Collection/stargazers) — stay updated, boost visibility |
| **Own a copy** | [**Fork**](https://github.com/MilesCorporate/The-Wallpaper-Collection/fork) — full collection under *your* GitHub (backup + customize) |
| **Use locally** | Clone (media files ~6.1 GiB, Git history included in the clone) |
| **Use on macOS** | *System Settings → Wallpaper → Add Folder…* → any of the 29 shelves |

```bash
# Clone the full collection
git clone https://github.com/MilesCorporate/The-Wallpaper-Collection.git

# Optional: shallow clone (faster, less git history)
git clone --depth 1 https://github.com/MilesCorporate/The-Wallpaper-Collection.git
```

Then open the folder for your device — or jump to [**Starter packs**](#starter-packs) below.

**Repo:** [github.com/MilesCorporate/The-Wallpaper-Collection](https://github.com/MilesCorporate/The-Wallpaper-Collection)

---

<a id="flat-by-design"></a>

## Flat by design — one level, on purpose

The macOS wallpaper pane reads **one folder**, not a tree. Point it at a folder that only contains subfolders and you get an empty-looking album — the images one level down are simply invisible. That is the entire reason this repository has no nesting.

```
The-Wallpaper-Collection/
├── 2018-2020 Wallpaper/      ← 603 images, directly inside
├── 2021 Wallpaper/           ← 318 images + 18 videos, directly inside
├── 2022 Wallpaper/           ← 151 images
├── GTAVI_Artwork_Wallpapers/ ← 146 images, directly inside
├── …                         ← 23 more shelves, same rule
├── Ultrawide Wallpapers/     ← 186 images
├── Phone Wallpapers/         ← 173 images
├── README.md
└── scripts/                  ← tooling, not wallpapers
```

**The rule:** `Shelf/` contains images; it never contains a folder.

- **29 shelves, one level, no exceptions.** Adding a subfolder is a bug, not a style choice.
- **Every shelf is a valid wallpaper album.** 1 file or 603 — the folder itself is the unit macOS understands.
- **Shells get simpler too.** No `**` globs, no `find -maxdepth` guesswork: `ls "Ultrawide Wallpapers"` is the whole lane.

### Make it a macOS wallpaper album in 20 seconds

1. **System Settings → Wallpaper → Add Folder…**
2. Pick a shelf, e.g. `~/Pictures/The-Wallpaper-Collection/2026 Wallpaper`
3. Done — macOS rotates through every image in that folder, and skips nothing, because nothing hides in a subfolder.

Want the whole museum in one place? Add the repository root, then drill into whichever shelf you want — each one is already flat.

*The same holds true for **Windows** (picture slideshow → *Browse*), **GNOME / KDE** slideshow extensions, and **Wallpaper Engine**'s folder watch: they all read a folder non-recursively.*

<details>
<summary><strong>What changed in the flattening (2026-10-28)</strong></summary>

| Change | Detail |
|---|---|
| **Files moved up** | 804 files from 68 nested folders (`Phone Wallpapers/iOS/…`, `2021/CyberPunk 2077/Arasaka/`, `Windows11/Wallpaper/ThemeA/`, `Social Assets/The Crew 2/01_SCREENSHOTS/`, …) |
| **Folders removed** | 78 — the 68 above plus 10 intermediate parents — including the two-deep `Windows11-DefaultWallpaper/4K/Wallpaper/Windows/` path |
| **Duplicates collapsed** | 7 byte-identical Surface images (the Oct-2018 event set and the 27-image Surface set shared them) |
| **Content lost** | none — every remaining file is unique |
| **Sub-theme names** | preserved where they matter in the filenames themselves (`Cyberpunk2077_Wallpapers_Arasaka_3840x2160_EN.webp`, `Surface Laptop 2 - Cobalt.jpg`, `0 - Aura #1 - 1920x1080.webp`) |

</details>

---

<a id="starter-packs"></a>

## Starter packs — five paths in, no overwhelm

Pick one lane. Star the repo if it lands. Fork when you want your own vault.

| Pack | Open these folders first | Best for |
|------|--------------------------|----------|
| **New machine** | `2026 Wallpaper` → `2025 Wallpaper` → `macOS-Collections` → `Apple Park` | Fresh 4K/5K/6K setup, Mac or PC |
| **Ultrawide / sim racing** | `Ultrawide Wallpapers` → `2026 Wallpaper` (F1, automotive) | 21:9 / 32:9 monitors |
| **Vibe / fandom** | `黑猫的野望壁纸包` · `2021 Wallpaper` (Cyberpunk) · `Phone Wallpapers` (Artemis II) | Anime, Night City, NASA |
| **Game art, every screen** | `GTAVI_Artwork_Wallpapers` (one folder, six aspect ratios) | GTA VI, Vice City, multi-device setup |
| **Automotive / design** | `BugattiDestrier` · `2026 Wallpaper` (search F1, Audi, Mercedes-AMG) | Hypercars, racing, industrial design |

---

<a id="star--fork--why-it-matters"></a>

## Star & Fork — why it matters

### Star — 2 seconds, real impact

- **Free bookmark** with release notifications when the collection grows  
- **Signals quality** to GitHub search and awesome-list curators  
- **Supports the maintainer** — curation is manual; stars are the thank-you  

[**Star The Wallpaper Collection**](https://github.com/MilesCorporate/The-Wallpaper-Collection/stargazers)

### Fork — make it yours

- **Personal backup** of ~6.1 GiB of media / 2,789 images + 18 videos on *your* account
- **Customize** — keep only the years/themes you love  
- **Contribute back** — PR new wallpapers into the shared museum  
- **Share** — point friends to *your* fork with your own notes  

[**Fork The Wallpaper Collection**](https://github.com/MilesCorporate/The-Wallpaper-Collection/fork)

### Spread the word

Know someone still using a blurry Pinterest crop? Send them:

`https://github.com/MilesCorporate/The-Wallpaper-Collection`

Tweet / post template:

> 8 years of curated wallpapers — 2,789 images + 18 videos, Cyberpunk, GTA VI, NASA Artemis II, Bugatti, anime, macOS 6K collections. 29 flat folders, no subfolders. Free repo.
> https://github.com/MilesCorporate/The-Wallpaper-Collection

---

### Why this collection hits different

| What you get | Why it matters |
|--------------|----------------|
| **Curated, not scraped** | Every one of the 29 shelves has a reason to exist — annual archive, brand drop, or dedicated aesthetic lane |
| **Flat, not nested** | One folder level means the macOS wallpaper pane, Windows slideshow and every folder picker can actually see the images |
| **Resolution-ready** | From 1080p classics to **4K / 5K / 6K / 8K** and **ultrawide (3440×1440+)**, including Formula 1, automotive, and Mac-native masters |
| **Device-aware sets** | iPad (YTECHB), iPhone 12 official, ultrawide packs, dark/light **paired** macOS gradients |
| **Culture + craft** | Cyberpunk corp factions, anime opus (**190** pieces), Apple Park **HEIC** campus set, **Artemis II** lunar flyby, and a dedicated **Bugatti** drop |
| **Living archive** | **2026** alone is **500.7 MiB / 222 images** — the active growth lane, not a stale snapshot |

---

### By the numbers

| Metric | Value |
|--------|-------|
| **Collection span** | 2018 → 2026 |
| **Top-level categories** | **29** folders |
| **Folder depth** | **1 level** — no subfolders, by design |
| **Working-tree media size** | **~6.1 GiB** (images and videos) |
| **Image files** | **2,789** (JPG, WebP, HEIC, HEIF — PNG retired to WebP) |
| **Video files** | **18** (MOV, iPhone 12 Live set in `2021 Wallpaper`) |
| **Resolution band** | 1080p through **8K** |
| **Largest single theme** | `黑猫的野望壁纸包` — **734.4 MiB**, **189** anime wallpapers |
| **Newest spotlight** | `2026 Wallpaper` — **500.7 MiB**, **222** images |
| **Newest thematic drop** | `GTAVI_Artwork_Wallpapers` — **146** GTA VI artworks: 19 sets × six cuts, 6 logo variants, album art, 4 posters |
| **Fresh thematic drop** | `BugattiDestrier` — **33** Bugatti Solitaire Destrier wallpapers |

---

### Who this is for

- **Desktop maximalists** — ultrawide, multi-monitor, 4K/5K who want files that actually fill the canvas  
- **Mac people** — HEIC Apple Park, `macOS-Collections` 6K stills, macOS-style gradients, iPhone/iPad official lanes  
- **Gamers & sci-fi heads** — Cyberpunk 2077 corporate sets, The Crew 2, ROG/MSI era, WallpaperEngine-ready vibes  
- **Photography lovers** — Unsplash curation across years, Getty picks, landscape and astro  
- **Anime / illustration fans** — the largest dedicated pack in the repo  
- **Car & design people** — Bugatti Solitaire Destrier, F1, Audi RS, and Mercedes-AMG visual lanes
- **Space nerds** — **NASA Artemis II** Earth–Moon–Orion views
- **Archivists** — year-by-year folders that tell the story of what was worth saving each season  

---

### How the archive is organized

```
The-Wallpaper-Collection/
├── 📅 Annual shelves (2018–2026)   ← time machine: what was hot each year
├── 🎨 Thematic vaults              ← deep dives: brands, games, textures, automotive
├── 🖥️ Ultrawide Wallpapers         ← 21:9, 32:9 and panorama, in one lane
├── 📱 Phone Wallpapers             ← every portrait screen, in one lane
├── 📣 Social Assets                ← avatars, banners, press kits (not wallpapers)
└── README.md                       ← you are here
```

**Annual shelves** = chronological taste. **Thematic shelves** = obsession-level depth on one vibe. Nothing is nested; the folder name is the whole taxonomy.

---

### The 29 shelves, at a glance

#### Annual — a timeline of taste

| Shelf | Images | Size | In one line |
|-------|-------:|-----:|-------------|
| `2018-2020 Wallpaper` | 601 | 1009.8 MiB | Foundation era: Fluent, Surface, ROG, MSI, Windows |
| `2021 Wallpaper` | 318 + 18 video | 774.1 MiB | Gaming renaissance: Cyberpunk factions, iPhone 12 Live |
| `2022 Wallpaper` | 148 | 274.3 MiB | Quality over quantity |
| `2023 Wallpaper` | 104 | 226.9 MiB | Modern minimalism |
| `2024 Wallpaper` | 89 | 225.4 MiB | Diverse fusion, transition year |
| `2025 Wallpaper` | 207 | 641.6 MiB | The evolution year — best all-round shelf |
| `2026 Wallpaper` | 222 | 500.7 MiB | Current flagship lane |

#### Device & format lanes

| Shelf | Images | Size | In one line |
|-------|-------:|-----:|-------------|
| `Ultrawide Wallpapers` | 186 | 486.0 MiB | Everything ≥ 2.05:1 — 21:9, 32:9, panorama |
| `Phone Wallpapers` | 173 | 89.8 MiB | iOS, Android, NASA Artemis II, misc — all portrait |
| `Social Assets` | 125 | 21.2 MiB | Avatars, banners, The Crew 2 press kit — not wallpapers |

#### Thematic vaults, brands & OS-native

| Shelf | Images | Size | In one line |
|-------|-------:|-----:|-------------|
| `黑猫的野望壁纸包` | 189 | 734.4 MiB | Anime cathedral — the largest pack |
| `macOS-Collections` | 16 | 209.1 MiB | Apple's 6K collection stills (up to 6106×4512) |
| `GTAVI_Artwork_Wallpapers` | 146 | 316.3 MiB | GTA VI official artwork — 19 sets × 6 format cuts, plus posters |
| `BugattiDestrier` | 33 | 141.4 MiB | BUGATTI Solitaire Destrier hypercar drop |
| `Apple Park` | 9 | 129.3 MiB | HEIC campus architecture |
| `Stokes` | 10 | 95.8 MiB | Expressive fine-art leaning |
| `Unsplash` | 20 | 77.4 MiB | Photographer-attributed professional work |
| `CyberPunk Wallpaper` | 29 | 70.3 MiB | Neon noir standalone |
| `Texture` | 11 | 68.0 MiB | Stone, fabric, metal, organic surfaces |
| `MKBHDWallpapers` | 26 | 38.6 MiB | Tech aesthetic, 8K polygon, Bleeding Edge |
| `CrystalWallpapers` | 22 | 32.1 MiB | Crystal & refraction renders |
| `Windows11-DefaultWallpaper` | 34 | 25.4 MiB | Theme A–D, 4K, touch keyboard, Spotlight |
| `Facets` | 5 | 13.0 MiB | Polygonal / geometric abstract |
| `GettyImages` | 20 | 10.0 MiB | Stock photography selections |
| `wallpapers_pack` | 3 | 8.6 MiB | General mixed pack |
| `Mac Internal` | 14 | 4.8 MiB | Mac-internal design language experiments |
| `Look Back` | 7 | 2.5 MiB | Vintage nostalgia |
| `Aura Wallpaper` | 21 | 990.4 KiB | The Aura gradient system, desktop sizes |
| `LinksPhotograph` | 1 | 160.8 KiB | Compact reference archive |

---

## Annual collections — a timeline of taste

### `2018-2020 Wallpaper` · 1009.8 MiB · 601 images  
**The foundation era**

Where the standards were set. This is the **brand-and-platform** chapter, and every set now sits directly in the shelf — the filename tells you which one it came from:

- **Fluent Design Collection** — Microsoft's design language, clean and confident (`Abstract Office.webp`, `Data Stream.jpg`, …)  
- **Surface Collection** — WallpaperHub-era Surface exclusives (`Surface Laptop 2 - Cobalt.jpg`, `Surface Studio 2.jpg`, …)  
- **MSI** & **ROG** — gaming hardware identity, esports energy (`ROG_wallpaper_…`, `wallpaper_1591…`)  
- **The Crew 2** press kit — the full social-media drop now lives in `Social Assets`  
- **Windows Wallpapers Collection** — official Windows aesthetics (`Windows 10 Bliss.jpg`, `Betta Fish.jpg`, …)  
- **October 2018 Event Collection** — event-era Surface/Headphones drops  

*Perfect if you want nostalgic Windows/Surface/ROG energy on a modern panel.*

---

### `2021 Wallpaper` · 774.1 MiB · 318 images + 18 videos  
**The gaming renaissance**

The year the repo went **loud**:

- **CyberPunk 2077** — corporate faction packs: **Arasaka**, **Kang Tao**, **Militech**, **Trauma Team** (each PNG now a WebP, faction name in the filename)  
- **Hello** — minimalist greeting-series designs  
- **Holiday** — seasonal warmth  
- **Yosemite** — national-park grandeur  
- **iPhone 12 Live** — the 18 **MOV** files, the only videos in the collection  

*If your desktop should feel like Night City with optional Apple polish.*

---

### `2022 Wallpaper` · 274.3 MiB · 148 images  
**Quality over quantity**

A tighter year — fewer files, higher bar. The curation philosophy shifted from “collect everything good” to **“only keep what still slaps.”**

---

### `2023 Wallpaper` · 226.9 MiB · 104 images  
**Modern minimalism**

Clean lines, calm palettes, contemporary restraint. Ideal for **focus setups** and laptops you do not want visually shouting.

---

### `2024 Wallpaper` · 225.4 MiB · 89 images  
**Diverse fusion**

Mixed styles reflecting how design trends collided — abstract, photo, tech, moody darks. A **transition year** into the AI-and-ultrawide era.

---

### `2025 Wallpaper` · 641.6 MiB · 207 images  
**The evolution year**

The most **well-rounded** single-year shelf in the repo:

- **Dark / Light paired 4K gradients** (`*_DM-4K` / `*_LM-4K`) — built for macOS theme switching  
- **Massive Mac-native masters** (e.g. `20250901_Mac.jpg` tier — multi-megabyte detail)  
- **YTECHB iPad** curation — tablet aspect ratios done right  
- **AI art (aishot and similar)** — generative aesthetics without abandoning photography  
- **Automotive & F1** — Ferrari, Mercedes-AMG, BMW, concept cars at **1440w+**  
- **Unsplash 2025** — fresh professional work  
- **Nature** — rivers, mountains, oceans, weather drama  

*This is the folder you open first for a new machine setup.*

---

### `2026 Wallpaper` · 500.7 MiB · 222 images  
**The current flagship lane**

Not a teaser folder — a **full-season drop**:

- **Unsplash 2026** — photographer-attributed filenames (`*-unsplash.jpg`)  
- **Nature & wildlife** — whales, landscapes, atmospheric skies  
- **Automotive & racing** — Audi RS, Formula 1 (Ferrari, Mercedes-AMG W17), high-res wides  
- **macOS heritage & new** — Mavericks nostalgia, `*_Mac.webp` series, Rose gradients  
- **Pexels / mixed pro stock** — variety without losing cohesion  

**If you only sync one folder this month, sync this one.**

---

## Thematic vaults — obsession, packaged

### `黑猫的野望壁纸包` · 734.4 MiB · 189 images  
**The anime cathedral**

The **largest themed pack** in the entire repository. Otaku culture, illustration-forward compositions, Japanese animation aesthetics at full volume. If you want one folder that defines “collection personality,” it is this one.

---

### `macOS-Collections` · 209.1 MiB · 16 images  
**Apple's 6K collection stills**

Official macOS collection artwork at **6K** — mostly 6016 px wide, up to **6106×4512** — the wide, cinematic scenes Apple ships as 6K desktop pictures. Pairs beautifully with a Retina display and macOS's own colour management; includes the dark/server-room variants (`10-5-Server-6k.jpg`, `10-6-Server-6k.jpg`).

---

### `GTAVI_Artwork_Wallpapers` · 316.3 MiB · 146 images  
**Vice City, in six aspect ratios**

Rockstar's **Grand Theft Auto VI** artwork, kept as one shelf: the key art of **Jason & Lucia** across seven scenes (`01`, `02`, `Beach`, `Lock and Load`, `Robbery`, `Rooftop`, `Motel`), the **supporting cast** (Boobie Ike, Real Dimez, Dre'Quan Priest, Raul Bautista, Cal Hampton, Brian Heder), the **Visit Leonida postcards** (Vice City, Ambrosia, Grassrivers, Leonida Keys, Port Gellhorn, Mount Kalaga), **Official Cover Art**, **The Album** cover, and the **Leonida map / cover art posters**.

- **Every scene ships in up to six cuts** — `landscape` 3840×2160, `portrait` 2160×3840, `phone` 2160×4800, `tablet` 3840×3840, `square` 2160×2160, `ultrawide` 5120×2160 — so the same artwork fits a 16:9 monitor, an iPad, a phone and a 21:9 panel.
- **Posters are print-sized**: the map and cover art go up to **5775×7900**.
- `*_With_Logos` variants are the same art with the GTA VI wordmark; the plain cuts are clean.
- Everything sits directly in the folder — the set name is the filename prefix (`Jason_Lucia_Rooftop_ultrawide.jpg`), not a subfolder.
- Filenames are kept **exactly as the set shipped them** (including the `Jason_Lucia_…` vs `Jason_and_Lucia_…` inconsistency) so the drop stays traceable to its source.

*This is the shelf to point at if you want one folder that matches your whole device lineup.*

---

### `BugattiDestrier` · 141.4 MiB · 33 images
**The hypercar room**

A dedicated **BUGATTI Solitaire Destrier** drop: sculptural bodywork, dark studio compositions, close details, and high-contrast automotive design. One model, one visual language, no filler — for the desktop that should feel like a concept car under a spotlight.

---

### `Apple Park` · 129.3 MiB · 9 HEIC images  
**Campus as art**

Premium **HEIC** photography of Apple Park — not wallpapers ripped from press JPEGs, but **architectural studies**:

| File | Subject |
|------|---------|
| `ApplePark.heic` | Campus panorama |
| `Arch.heic` | Curved architecture |
| `Entrance.heic` | Main entrance |
| `Fountain.heic` | Central fountain |
| `Lobby.heic` | Interior minimalism |
| `Pathway.heic` | Gardens & walkways |
| `Shadow.heic` | Light and shadow play |
| `Stairwell.heic` | Iconic spiral staircase |
| `Fitness.heic` | Fitness center interior |

*Best on Retina Mac displays; convert for Windows if needed (see [Formats](#file-formats--compatibility)).*

---

### `Phone Wallpapers` · 89.8 MiB · 173 images  
**The mobile lane — one folder for every portrait screen**

Phone art used to be scattered through the year folders (and, until October 2026, split into `iOS/`, `Android/`, `Misc/` subfolders). Now it is one flat shelf — exactly what you want to sync or point a phone-side picker at:

- **iPhone 12 official set** + **Teardown** wallpapers (16 stills plus 6 teardown pieces)  
- **Android** picks from 2018–2022, plus the **Aura** mobile gradients (`0 - Aura #1 - Mobile - 1242x2688.webp`, …)  
- **NASA Artemis II** — the 22 official mission wallpapers (1080×1920), Earth–Moon–Orion (`02-artemis-ii-*.jpg`)  
- **Misc** — everything else phone-shaped, mixed in one place  

*One folder to sync to a phone; desktop folders stay desktop-only.*

---

### `Ultrawide Wallpapers` · 486.0 MiB · 186 images  
**21:9, 32:9 and panorama — one lane for wide screens**

Every image at **2.05:1 or wider** (min 2560 px wide, 1000 px tall) lives here, as one flat album:

| Aspect | Typical resolutions | Images |
|--------|---------------------|-------:|
| 21:9 | 3440×1440, 2560×1080, 3840×1600, 5162×2160 | 142 |
| 32:9 | 5120×1440, 7680×2160 | 36 |
| Panorama | ≥ 4.0, 7500×1261+ murals | 10 |

*Add this one folder to wallpaper rotation and every panel gets something; check exact dimensions in Finder's preview when you need a pixel-perfect fit.*

*One deliberate exception: the **20 `GTAVI_Artwork_Wallpapers/…_ultrawide.jpg` (5120×2160)** stay with their set. A GTA VI scene is worth more as one complete group across six aspect ratios than as a lonely `ultrawide` cut in this lane — pick `Ultrawide Wallpapers` for the widest variety, or that folder when you want one artwork that fits every device you own.*

---

### `Social Assets` · 21.2 MiB · 125 images  
**Avatars, banners, press kits — deliberately not wallpapers**

- **The Crew 2** — the full Ubisoft press kit: Facebook covers, Twitter/Instagram/YouTube avatars, banners, key art  
- **Avatars** — small square profile images pulled out of 2018–2021  
- **Misc** — stray downloads (`images.jpg`, `download.jpeg`) that were never wallpapers  

*Kept for reference, separated so the wallpaper shelves stay clean.*

---

### `MKBHDWallpapers` · 38.6 MiB · 26 images  
**Tech aesthetic, creator-curated**

Marques Brownlee–adjacent tech wallpaper culture: **8K polygon** series, **Bleeding Edge** dark tech, numbered **1622xxx** series, vibrant color-tech hybrids. Built for people who care about **industrial design on a pixel grid**.

---

### `CrystalWallpapers` · 32.1 MiB · 22 images  
**Crystal & refraction**

Refractive surfaces, gem-like renders, glassy abstractions — formerly split into `Crystal/`, `Encorified/`, `New/` and `Unused/`, now one album. Gorgeous on **2K and 4K** where fine detail matters.

---

### `CyberPunk Wallpaper` · 70.3 MiB · 29 images  
**Neon noir standalone**

Extra Night City energy beyond the 2021 faction folders — dystopian futures, chrome and rain.

---

### `Aura Wallpaper` · 990.4 KiB · 21 images  
**Gradient system**

Desktop variants of the Aura gradient family — from simple two-tone to complex multi-stop blends (`0 - Aura #1 - 1920x1080.webp` through `4 - Aura #2 - 2560x1600.webp`). The mobile sizes live in `Phone Wallpapers`; the ultrawide sizes in `Ultrawide Wallpapers`.

---

### `Texture` · 68.0 MiB · `Stokes` · 95.8 MiB · `Facets` · 13.0 MiB  
**Surface, art, geometry**

- **Texture** — materials: stone, fabric, metal, organic surfaces  
- **Stokes** — expressive fine-art leaning  
- **Facets** — polygonal / geometric abstract  

The “my wallpaper is subtle but expensive” trio.

---

### `Unsplash` · 77.4 MiB · `GettyImages` · 10.0 MiB · `LinksPhotograph` · 160.8 KiB  
**Photography lane**

Hand-picked **Unsplash**, professional **Getty** selections, and a compact **LinksPhotograph** reference archive.

---

### `Mac Internal` · 4.8 MiB · `Windows11-DefaultWallpaper` · 25.4 MiB  
**OS-native energy**

Mac-internal design language experiments and **official Windows 11** default variants — Theme A–D, 4K, Spotlight, touch-keyboard assets — for purists who want **platform-authentic** backgrounds. The Windows `Desktop.ini` theme metadata was dropped when the theme folders were flattened; the images themselves are all still here.

---

### `Look Back` · 2.5 MiB · `wallpapers_pack` · 8.6 MiB  
**Retro & misc**

Vintage nostalgia (`Look Back`) plus a general mixed **`wallpapers_pack`** for surprises.

---

## Sources — quality bar, not quantity bar

| Source | What you are getting |
|--------|----------------------|
| **Unsplash** | Photographer-attributed professional work ([license](https://unsplash.com/license)) |
| **WallpaperEngine / Steam Workshop** | Community motion & static art (subscription/software may apply) |
| **MKBHD ecosystem** | Tech-forward visual culture |
| **Getty Images** | Stock photography selections — respect licensing for commercial use |
| **Apple / Microsoft / MSI / ROG** | Brand-official or brand-era releases |
| **NASA** | Artemis II mission media |
| **Automotive / design** | Curated vehicle imagery — respect the original rights holders |
| **AI platforms** | Midjourney, DALL·E, Stable Diffusion-era pieces in modern year folders |
| **Personal curation** | Anything here passed a human “keep” decision |

---

## Pick your setup

### 4K / 5K displays

Start with **`2025 Wallpaper`** and **`2026 Wallpaper`**, then **`MKBHDWallpapers`**, **`macOS-Collections`** (6K) and **`Apple Park`** (HEIC). You paid for pixels — use them.

### Ultrawide (21:9 / 32:9)

**`Ultrawide Wallpapers`** — 186 images, one album, all ≥ 2.05:1. No more hunting `3440x1440` across nine year folders.

**`GTAVI_Artwork_Wallpapers`** also carries **20 ultrawide cuts (5120×2160)** — the only wide-screen images deliberately left outside this lane, because they pair with phone / tablet / square versions of the same scene.

### Automotive / design

Start with **`BugattiDestrier`** for a focused hypercar set, then browse **`2026 Wallpaper`** for F1, Audi RS, Mercedes-AMG, and other wide automotive imagery.

### 1080p / older hardware

Everything scales down fine. Prioritize **`Texture`**, **`Stokes`**, **`2022–2023`** years for smaller file weights.

### iPad

**`2025 Wallpaper`** — YTECHB / iPad-optimized aspect ratios.

### iPhone

**`Phone Wallpapers`** — iPhone 12 official stills, Teardown, and Artemis II; the Live set is 18 MOV files in `2021 Wallpaper`.

### Android

**`Phone Wallpapers`** — 16:9 and 18:9 assets abound, plus the Aura mobile gradients.

### WallpaperEngine (dynamic)

Install via Steam. Some Workshop items need subscription. GPU recommended; disable aggressive battery saver for motion wallpapers.

---

<a id="file-formats--compatibility"></a>

## File formats & compatibility

| Format | Best for | Notes |
|--------|----------|-------|
| **JPEG** | Photos, large scenes | Smaller size, great for Unsplash/nature |
| **WebP** | Gradients, illustration, UI-clean art | Repo standard (q92); the last PNGs were re-encoded in Nov 2026 — **zero PNG files remain** |
| **HEIC / HEIF** | Apple Park set and other images | Native support varies; Windows may need HEIF extensions or conversion |
| **MOV** | iPhone 12 Live wallpapers (18 files in `2021 Wallpaper`) | Plays in QuickTime; macOS can use them as dynamic wallpapers |
| **PNG** | Not used | No PNG in the repo as of Nov 2026; add one only if lossless alpha is mandatory |

**Windows HEIC / HEIF tip:** Microsoft Store → *HEIF Image Extensions*, or run `bash scripts/heic2jpg.sh` to create JPEG siblings in place.

---

## Tooling

| Script | What it does |
|--------|--------------|
| `python3 scripts/stats.py` | Per-folder image/video counts and sizes. `--check` verifies this README **and** that no shelf has grown a subfolder, `--write` fixes the numbers |
| `python3 scripts/build_gallery.py` | Builds a local HTML gallery with lazy thumbnails in `gallery/` (gitignored) |
| `bash scripts/heic2jpg.sh` | Converts HEIC/HEIF to JPEG siblings for Windows / Linux |

### Gallery

Open [the gallery](https://wallpapers.frank-md.com/) and select a wallpaper to preview it at full size. Use the left and right arrow keys to browse and Esc to close the preview. **Hide from gallery** removes a wallpaper from your everyday view. To bring it back, choose **Show → Hidden** and open it to select **Restore wallpaper**.

To find copies you already saved, choose **Check my Mac folder** and select your personal wallpaper folder. The browser compares exact file contents, including in subfolders, so renamed copies still get an **Imported** badge. Scan again after adding or removing copies. Edited or re-encoded copies are treated as different files. The scan and hidden choices are saved in your browser. The comparison takes place on your device.

The [GitHub Pages workflow](.github/workflows/gallery-pages.yml) builds and publishes the gallery from this fork’s `main` branch.

---

## Copyright & fair use

This repository is a **personal curated archive** shared for appreciation and reference.

- **Rights remain with original creators and rights holders.**  
- **Personal desktop use** is the intended context.  
- **Commercial use** requires licenses from the relevant rights holder (Getty, brands, NASA media guidelines, etc.).  
- **Do not** redistribute the entire collection as a commercial product.  
- **Unsplash** — follow the [Unsplash License](https://unsplash.com/license).  
- **WallpaperEngine** — requires valid Steam/Workshop terms.  

Found a rights issue? Open a GitHub Issue — takedown-friendly.

---

## Curation philosophy

1. **Would I actually set this?** — keeper test  
2. **Does the folder teach a story?** — year or theme, never “misc_(final)(2)”  
3. **One level, always** — a shelf holds images, not folders; macOS only reads the level you point at  
4. **Resolution honesty** — keep native high-res; avoid upscaled mush  
5. **Annual closure** — each year gets its lane; active work lives in the current year folder  
6. **Special drops earn a folder, not a subfolder** — NASA Artemis II fits inside `Phone Wallpapers` as a filename prefix, not a nested directory  

---

## Update log

| When | What changed |
|------|----------------|
| **Nov 20, 2026** | **De-duplicated: 50 files / 83.7 MiB removed, none unique.** 30 Windows 11 copies from `2021 Wallpaper` (the themed shelf keeps the full set), 3 duplicate macOS 6K files, 9 other cross-shelf duplicates, 6 stray `_副本` / `copy` / `(2)` files. Also converted the last 5 PNGs to WebP q92 (26.8 → 2.1 MiB, PSNR 41.9–50 dB). Repo now **29 folders / 2,789 images / 18 videos / ~6.1 GiB**, still one level, zero subfolders |
| **Nov 20, 2026** | **New shelf:** `GTAVI_Artwork_Wallpapers` — **146** GTA VI artworks (19 sets × six format cuts, 6 logo variants, album art, 4 posters up to 5775×7900) added and flattened on arrival. Repo now **29 folders / 2,839 images / 18 videos / ~6.2 GiB**, still one level, zero subfolders |
| **Oct 28, 2026** | **Flat layout.** All 28 shelves reduced to one level: **804 files** moved up, **78** empty subfolders removed, **7** byte-identical duplicates collapsed (Oct-2018/Surface set). `macOS-Collections` documented. Repo now **28 folders / 2,688 images / 18 videos / ~5.9 GiB**, ready for *System Settings → Wallpaper → Add Folder…* |
| **Oct 21, 2026** | Re-curated: phone wallpapers → `Phone Wallpapers/`, press kits & avatars → `Social Assets/`; byte-identical `Year of 2021` tree removed; new `Ultrawide Wallpapers/` lane; PNG art re-encoded to WebP q92; repo then **28 folders / 2,685 images / 18 videos / ~5.8 GiB**, `.git` down from 8.9 GB to 5.7 GB — existing clones/forks: see **[MIGRATION.md](MIGRATION.md)** |
| **Oct 8, 2026** | Stats checked against the working tree: **27 folders**, **3,079 images**, **36 videos**, ~**10.2 GiB** of media; `2026 Wallpaper` has **272 images / ~963 MiB** |
| **Aug 7, 2026** | README stats refresh: ~18 GB, **3,033 images**, **26 folders**; added **`BugattiDestrier`** (33 images / 141 MB) |
| **Jun 2026** | README v10 showcase edition; previous stats snapshot (2,918 files, 25 categories) |
| **2026** | Earlier snapshot: `2026 Wallpaper` → **242 images / 831 MB**; added the **NASA Artemis II** set (22 phone wallpapers) |
| **2025** | **252 images / 1.1 GB** — AI art, iPad series, ultrawide, macOS DM/LM pairs, F1/automotive |
| **2024** | 383 MB — style fusion year |
| **2023** | 309 MB — minimalism pass |
| **2021** | Cyberpunk corp factions peak; iPhone 12 official |
| **2018** | Collection born — Fluent, Surface, ROG, MSI standards |

---

## Acknowledgments

**Unsplash** photographers, **WallpaperEngine** creators, **MKBHD** & **YTECHB**, **NASA** for Artemis II public imagery, game art teams (**Cyberpunk 2077**, **The Crew 2**), **Apple** & **Microsoft** design ecosystems, automotive designers and photographers, AI artists pushing new aesthetics, and every independent photographer whose work made the cut.

---

## Contact & contribute

**Want this collection to grow?** Star it. Fork it. Open a PR. That is how open-source archives win.

| How to help | Link |
|-------------|------|
| **Star** (bookmark + discoverability) | [github.com/MilesCorporate/The-Wallpaper-Collection/stargazers](https://github.com/MilesCorporate/The-Wallpaper-Collection/stargazers) |
| **Fork** (your copy + PRs) | [github.com/MilesCorporate/The-Wallpaper-Collection/fork](https://github.com/MilesCorporate/The-Wallpaper-Collection/fork) |
| **Issues** — suggest a folder, report copyright | [New Issue](https://github.com/MilesCorporate/The-Wallpaper-Collection/issues/new) |
| **Recommendations** | Wallpaper links worth a permanent shelf |

**Contribution ideas:** new year folder drops · thematic packs · better README tables · device-specific starter lists · translations.

**One rule to remember:** add files to an existing shelf or propose a new top-level shelf — never a subfolder. See [CONTRIBUTING.md](CONTRIBUTING.md).

Photographers, designers, and fellow curators — welcome.

---

<p align="center">
  <a href="https://github.com/MilesCorporate/The-Wallpaper-Collection/stargazers"><img src="https://img.shields.io/badge/⭐_Star_if_this_helped-ff4785?style=for-the-badge" alt="Star"></a>
  <a href="https://github.com/MilesCorporate/The-Wallpaper-Collection/fork"><img src="https://img.shields.io/badge/🍴_Fork_the_museum-24292f?style=for-the-badge" alt="Fork"></a>
</p>

---

### Collection highlights — trophy case

| Trophy | Holder |
|--------|--------|
| Largest theme | `黑猫的野望壁纸包` (734.4 MiB, 189 images) |
| Most versatile year | `2025 Wallpaper` (209 images, DM/LM pairs, Mac masters, F1) |
| Current growth engine | `2026 Wallpaper` (222 images, 500.7 MiB) |
| Newest automotive drop | `BugattiDestrier` (33 Bugatti wallpapers) |
| Newest game-theme drop | `GTAVI_Artwork_Wallpapers` (146 GTA VI artworks) |
| Best one-folder-fits-every-screen | `GTAVI_Artwork_Wallpapers` (same art in 6 aspect ratios) |
| Most “premium device” | `Apple Park` (9× HEIC architectural) |
| Highest native resolution | `macOS-Collections` (6K, up to 6106×4512) |
| Most “wow, that is real space” | `Phone Wallpapers` (22 Artemis II mission wallpapers) |
| Deepest game lore | `2021 Wallpaper` (Cyberpunk corporate factions) · `GTAVI_Artwork_Wallpapers` (Leonida cast & map) |

---

**Last updated:** November 20, 2026 · **Version:** v12.1 GTA VI Edition · **Release:** v5.0.0

**Discoverability tags:** `wallpaper` `wallpapers` `4k-wallpaper` `ultrawide` `macos` `unsplash` `cyberpunk` `anime-wallpaper` `nasa` `curated` `desktop-background`

<p align="center">
  <strong>⭐ Star · 🍴 Fork · 🔗 Share</strong><br>
  <a href="https://github.com/MilesCorporate/The-Wallpaper-Collection">MilesCorporate/The-Wallpaper-Collection</a>
</p>

*Eight years. Twenty-nine flat shelves. One clone — star it if it earns a place on your desktop.*
