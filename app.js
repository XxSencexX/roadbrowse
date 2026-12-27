const form = document.querySelector('#browse-form');
const input = document.querySelector('#url');
const list = document.querySelector('#favorites');
const storageKey = 'roadbrowse-favorites-v1';
function normalize(raw) {
  const value = raw.trim();
  if (!value) return null;
  try { return new URL(/^[a-z]+:\/\//i.test(value) ? value : `https://${value}`).href; }
  catch { return null; }
}
function getFavorites() {
  try { return JSON.parse(localStorage.getItem(storageKey) || '[]').filter(x => typeof x === 'string'); }
  catch { return []; }
}
function renderFavorites() {
  const favorites = getFavorites();
  list.replaceChildren();
  if (!favorites.length) {
    const empty = document.createElement('span'); empty.className = 'empty'; empty.textContent = 'Saved links appear here'; list.append(empty); return;
  }
  favorites.forEach(url => {
    const a = document.createElement('a'); a.className = 'favorite'; a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.textContent = new URL(url).hostname.replace(/^www\./, ''); list.append(a);
  });
}
form.addEventListener('submit', event => {
  event.preventDefault(); const url = normalize(input.value);
  if (!url) { input.setCustomValidity('Enter a valid website address.'); input.reportValidity(); return; }
  input.setCustomValidity(''); window.open(url, '_blank', 'noopener,noreferrer');
});
input.addEventListener('input', () => input.setCustomValidity(''));
document.querySelector('#add-favorite').addEventListener('click', () => {
  const url = normalize(input.value); if (!url) { input.focus(); return; }
  const favorites = getFavorites(); if (!favorites.includes(url)) favorites.unshift(url);
  localStorage.setItem(storageKey, JSON.stringify(favorites.slice(0, 8))); renderFavorites();
});
const ua = navigator.userAgent;
let name = 'Desktop browser'; let detail = 'RoadBrowse opens regular browser tabs on this device.';
if (/iPad|iPhone|iPod/.test(ua)) { name = 'iPhone or iPad'; detail = 'RoadBrowse runs in Safari or another iOS browser. It cannot appear as a general browser in CarPlay.'; }
else if (/Android/.test(ua)) { name = 'Android device'; detail = 'RoadBrowse runs in your Android browser. Android Auto does not expose a general browser surface.'; }
document.querySelector('#platform').innerHTML = `<span class="device-dot"></span><div><strong>${name}</strong><p>${detail}</p></div>`;
document.querySelector('#year').textContent = new Date().getFullYear();
renderFavorites();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => {});
