'use strict';

const byId = id => document.getElementById(id);
const { base, wallpapers } = JSON.parse(byId('catalog').textContent);
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
const number = new Intl.NumberFormat();
const decimal = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
const pageSize = 60;
const hiddenKey = 'wallpaper-gallery-hidden';
const scanKey = 'wallpaper-gallery-folder-scan';
const grid = byId('grid');
const more = byId('more');
const search = byId('search');
const folder = byId('folder');
const orientation = byId('orientation');
const statusFilter = byId('status-filter');
const sort = byId('sort');
const chooseFolder = byId('choose-folder');
const folderPicker = byId('folder-picker');
const forgetFolder = byId('forget-folder');
const scanStatus = byId('scan-status');
const scanNote = byId('scan-note');
const undo = byId('undo');
const viewer = byId('viewer');
const preview = byId('preview');
const download = byId('download');
const downloadStatus = byId('download-status');
const previous = byId('previous');
const next = byId('next');

for (const wallpaper of wallpapers) {
  const separator = wallpaper.p.lastIndexOf('/');
  wallpaper.name = wallpaper.p.slice(separator + 1);
  wallpaper.folder = separator < 0 ? '' : wallpaper.p.slice(0, separator);
  wallpaper.shape = wallpaper.w > wallpaper.h ? 'landscape' :
    wallpaper.w < wallpaper.h ? 'portrait' : 'square';
}

function readState(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const savedHidden = readState(hiddenKey, []);
const hidden = new Set(Array.isArray(savedHidden) ? savedHidden : []);
const savedScan = readState(scanKey, null);
let scan = Array.isArray(savedScan?.matches) ? savedScan : null;
let imported = new Set(scan?.matches);
let rows = [];
let visible = pageSize;
let currentIndex = -1;
let previewVersion = 0;
let lastChange;

const folders = [...new Set(wallpapers.map(wallpaper => wallpaper.folder).filter(Boolean))];
for (const name of folders.sort(collator.compare)) {
  folder.add(new Option(name, name));
}

function filesize(bytes) {
  if (bytes < 1000) return number.format(bytes) + ' B';
  if (bytes < 1000000) return decimal.format(bytes / 1000) + ' KB';
  return decimal.format(bytes / 1000000) + ' MB';
}

function dimensions({ w, h }) {
  return number.format(w) + ' × ' + number.format(h);
}

function thumbnail(wallpaper) {
  return 'thumbs/' + wallpaper.t;
}

function originalUrl(wallpaper) {
  return base + wallpaper.p.split('/').map(encodeURIComponent).join('/');
}

function appendCards(start) {
  const cards = document.createDocumentFragment();
  for (const [offset, wallpaper] of rows.slice(start, visible).entries()) {
    const card = byId('wallpaper-card').content.cloneNode(true);
    const button = card.querySelector('button');
    button.setAttribute('aria-label', 'Preview ' + wallpaper.p);
    button.addEventListener('click', () => {
      showWallpaper(start + offset);
      viewer.showModal();
    });
    card.querySelector('img').src = thumbnail(wallpaper);
    card.querySelector('.badge').hidden = !imported.has(wallpaper.sha);
    const name = card.querySelector('.filename');
    name.textContent = wallpaper.name;
    name.title = wallpaper.p;
    card.querySelector('.dimensions').textContent = dimensions(wallpaper);
    card.querySelector('.file-size').textContent = filesize(wallpaper.b);
    cards.append(card);
  }
  grid.append(cards);
  more.hidden = rows.length <= visible;
}

function render() {
  const term = search.value.trim().toLowerCase();
  const status = statusFilter.value;
  rows = wallpapers.filter(wallpaper => {
    if (hidden.has(wallpaper.p) !== (status === 'hidden')) return false;
    if (status === 'imported' && !imported.has(wallpaper.sha)) return false;
    if (status === 'remaining' && imported.has(wallpaper.sha)) return false;
    return (!folder.value || wallpaper.folder === folder.value) &&
      (!orientation.value || wallpaper.shape === orientation.value) &&
      (!term || wallpaper.p.toLowerCase().includes(term));
  });
  const byPath = (a, b) => collator.compare(a.p, b.p);
  const sorters = {
    name: (a, b) => collator.compare(a.name, b.name) || byPath(a, b),
    resolution: (a, b) => b.w * b.h - a.w * a.h || byPath(a, b),
    bytes: (a, b) => b.b - a.b || byPath(a, b),
    folder: byPath,
  };
  rows.sort(sorters[sort.value]);
  grid.replaceChildren();
  appendCards(0);
  byId('count').textContent = number.format(rows.length) + ' of ' +
    number.format(wallpapers.length) + ' wallpapers';
  byId('empty').hidden = rows.length > 0;
  const emptyMessages = {
    hidden: 'No hidden wallpapers match these filters.',
    imported: 'No imported wallpapers match these filters.',
    remaining: 'No unimported wallpapers match these filters.',
  };
  byId('empty-message').textContent = emptyMessages[status] || 'No wallpapers match these filters.';
}

function resetResults() {
  visible = pageSize;
  render();
}

search.addEventListener('input', resetResults);
for (const filter of [folder, orientation, statusFilter, sort]) {
  filter.addEventListener('change', resetResults);
}
byId('reset').addEventListener('click', () => {
  for (const filter of [search, folder, orientation, statusFilter]) filter.value = '';
  resetResults();
  search.focus();
});
more.addEventListener('click', () => {
  const start = visible;
  visible += pageSize;
  appendCards(start);
  grid.children[start]?.firstElementChild.focus();
});

function renderScanStatus() {
  for (const value of ['imported', 'remaining']) {
    statusFilter.querySelector('option[value="' + value + '"]').disabled = !scan;
    if (!scan && statusFilter.value === value) statusFilter.value = '';
  }
  chooseFolder.textContent = scan ? 'Rescan folder' : 'Check my Mac folder';
  forgetFolder.hidden = !scan;
  if (!scan) {
    scanStatus.textContent = 'See which wallpapers you’ve already copied.';
    scanNote.textContent = 'Your files stay on your Mac.';
    return;
  }
  const count = wallpapers.filter(wallpaper => imported.has(wallpaper.sha)).length;
  scanStatus.textContent = number.format(count) + ' imported · ' + scan.folder;
  scanNote.textContent = scan.unreadable
    ? number.format(scan.unreadable) + ' files couldn’t be read. Make them available locally and rescan.'
    : 'Rescan after adding or removing copies in Finder.';
}

const catalogBySize = new Map();
for (const { b, sha } of wallpapers) {
  if (!catalogBySize.has(b)) catalogBySize.set(b, new Set());
  catalogBySize.get(b).add(sha);
}

chooseFolder.addEventListener('click', () => {
  if (!crypto.subtle || !('webkitdirectory' in folderPicker)) {
    scanNote.textContent = 'Folder checking needs the HTTPS gallery and a browser with folder selection.';
    return;
  }
  folderPicker.click();
});

folderPicker.addEventListener('change', async () => {
  const files = Array.from(folderPicker.files);
  folderPicker.value = '';
  const source = files[0]?.webkitRelativePath.split('/')[0] || 'Selected folder';
  const candidates = files.filter(file => catalogBySize.has(file.size));
  const matches = new Set();
  let unreadable = 0;
  chooseFolder.disabled = forgetFolder.disabled = true;
  scanStatus.textContent = 'Checking ' + source + '…';
  scanNote.textContent = 'Comparing file contents on this device.';

  for (const file of candidates) {
    try {
      const buffer = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      const sha = Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, '0')).join('');
      if (catalogBySize.get(file.size).has(sha)) matches.add(sha);
    } catch {
      unreadable++;
    }
  }

  scan = { folder: source, matches: [...matches], unreadable };
  imported = matches;
  chooseFolder.disabled = forgetFolder.disabled = false;
  const remembered = saveState(scanKey, scan);
  renderScanStatus();
  if (!remembered) scanNote.textContent += ' This browser couldn’t remember the scan after reload.';
  const current = viewer.open ? rows[currentIndex] : null;
  render();
  if (current) {
    const index = rows.indexOf(current);
    if (index < 0) viewer.close();
    else showWallpaper(index);
  }
});

forgetFolder.addEventListener('click', () => {
  scan = null;
  imported.clear();
  const remembered = saveState(scanKey, null);
  renderScanStatus();
  if (!remembered) scanNote.textContent = 'This browser couldn’t clear the saved scan after reload.';
  render();
  chooseFolder.focus();
});

function showWallpaper(index) {
  const wallpaper = rows[index];
  if (!wallpaper) return;
  currentIndex = index;
  const version = ++previewVersion;
  const url = originalUrl(wallpaper);
  byId('viewer-title').textContent = wallpaper.name;
  byId('viewer-folder').textContent = wallpaper.folder;
  byId('viewer-position').textContent = number.format(index + 1) + ' / ' + number.format(rows.length);
  byId('viewer-size').textContent = dimensions(wallpaper) + ' px · ' + filesize(wallpaper.b);
  byId('viewer-imported').hidden = !imported.has(wallpaper.sha);
  byId('toggle-hidden').textContent = hidden.has(wallpaper.p) ? 'Restore wallpaper' : 'Hide from gallery';
  byId('original').href = url;
  byId('viewer-quality').textContent = '';
  downloadStatus.textContent = '';
  previous.setAttribute('aria-disabled', index === 0);
  next.setAttribute('aria-disabled', index === rows.length - 1);
  preview.alt = wallpaper.name;
  preview.src = thumbnail(wallpaper);
  const original = new Image();
  original.src = url;
  original.decode().then(() => {
    if (version === previewVersion) preview.src = url;
  }).catch(() => {
    if (version === previewVersion) {
      byId('viewer-quality').textContent = 'Showing the thumbnail. You can still download the original.';
    }
  });
}

previous.addEventListener('click', () => showWallpaper(currentIndex - 1));
next.addEventListener('click', () => showWallpaper(currentIndex + 1));
byId('close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
document.addEventListener('keydown', event => {
  if (viewer.open && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    event.preventDefault();
    showWallpaper(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
viewer.addEventListener('close', () => {
  previewVersion++;
  preview.removeAttribute('src');
  const card = grid.children[Math.min(currentIndex, grid.children.length - 1)];
  (card?.firstElementChild || (undo.hidden ? search : undo)).focus();
});

byId('toggle-hidden').addEventListener('click', () => {
  const { p } = rows[currentIndex];
  const wasHidden = hidden.has(p);
  if (wasHidden) hidden.delete(p);
  else hidden.add(p);
  lastChange = { p, wasHidden };
  const remembered = saveState(hiddenKey, [...hidden]);
  undo.textContent = (wasHidden ? 'Undo restore' : 'Undo hide') +
    (remembered ? '' : ' (this visit only)');
  undo.hidden = false;
  render();
  if (!rows.length) viewer.close();
  else showWallpaper(Math.min(currentIndex, rows.length - 1));
});

undo.addEventListener('click', () => {
  if (lastChange.wasHidden) hidden.add(lastChange.p);
  else hidden.delete(lastChange.p);
  saveState(hiddenKey, [...hidden]);
  undo.hidden = true;
  render();
  search.focus();
});

download.addEventListener('click', async () => {
  if (download.getAttribute('aria-disabled') === 'true') return;
  const wallpaper = rows[currentIndex];
  const version = previewVersion;
  download.setAttribute('aria-disabled', 'true');
  downloadStatus.textContent = 'Preparing download…';
  let objectUrl;
  try {
    const url = originalUrl(wallpaper);
    const link = document.createElement('a');
    link.download = wallpaper.name;
    if (location.protocol === 'file:') {
      link.href = url;
    } else {
      const response = await fetch(url, { credentials: 'omit' });
      if (!response.ok) throw new Error('Original unavailable');
      objectUrl = URL.createObjectURL(await response.blob());
      link.href = objectUrl;
    }
    viewer.append(link);
    link.click();
    link.remove();
    if (version === previewVersion) downloadStatus.textContent = '';
  } catch {
    if (version === previewVersion) {
      downloadStatus.textContent = 'Download failed. Try again or use Open original.';
    }
  } finally {
    download.removeAttribute('aria-disabled');
    if (objectUrl) setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
  }
});

renderScanStatus();
render();
