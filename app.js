// Reads links.json and builds the page. You normally never need to edit this file.
const PLATFORM_ICONS = ["youtube","instagram","tiktok","x","facebook","telegram","whatsapp","github"];
const SVG = {
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>'
};
const ICON_DATA = {
  link: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>'),
  email: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'),
  phone: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>')
};

function make(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function iconUrl(platform) {
  const p = (platform || "link").toLowerCase().trim();
  if (window.AKL_ICONS && AKL_ICONS[p]) return AKL_ICONS[p];
  if (PLATFORM_ICONS.includes(p)) return `assets/platform-icons/${p}.svg`;
  return ICON_DATA[p] || ICON_DATA.link;
}
function handleOf(url) {
  if (url.startsWith("mailto:")) return url.slice(7);
  if (url.startsWith("tel:")) return url.slice(4);
  const last = url.replace(/[?#].*$/, "").replace(/\/$/, "").split("/").pop();
  return /^https?:$/.test(last) || !last ? "" : "@" + last.replace(/^@/, "");
}

function render(data) {
  if (data.logo) { const l = document.getElementById("logo"); l.src = data.logo; if (data.logo_alt) l.alt = data.logo_alt; }

  const bio = document.getElementById("bio");
  (data.bio || []).forEach((line, i) => { if (i) bio.append(document.createElement("br")); bio.append(line); });
  if (data.bio_en) { bio.append(document.createElement("br")); bio.append(make("span", "en", data.bio_en)); }

  const socials = document.getElementById("socials");
  for (const s of data.socials || []) {
    if (!s.url || s.hidden) continue;
    const a = make("a", "btn social");
    a.href = s.url; a.target = "_blank"; a.rel = "noopener";
    const ico = make("span", "ico"); ico.style.setProperty("--icon", `url("${iconUrl(s.platform)}")`);
    a.append(ico, make("span", "label", s.label || s.platform), make("span", "handle", s.handle || handleOf(s.url)));
    socials.append(a);
  }

  const links = document.getElementById("links");
  for (const l of data.links || []) {
    if (l.hidden) continue;
    if (l.heading) { links.append(make("h2", "heading", l.heading)); continue; }
    if (!l.url) continue;
    const a = make("a", "btn card");
    a.href = l.url; a.target = "_blank"; a.rel = "noopener";
    if (l.image) { const img = make("img", "thumb"); img.src = l.image; img.alt = ""; img.loading = "lazy"; a.append(img); }
    else { const t = make("span", "thumb icon"); t.innerHTML = SVG.link; a.append(t); }
    const text = make("span", "text");
    text.append(make("span", "title", l.title || l.url));
    if (l.subtitle) text.append(make("span", "sub", l.subtitle));
    const arrow = make("span", "arrow"); arrow.innerHTML = SVG.arrow;
    a.append(text, arrow);
    links.append(a);
  }

  if (data.slogan) document.getElementById("slogan").textContent = data.slogan;
  if (data.slogan_en) document.getElementById("slogan-en").textContent = data.slogan_en;
}

const shareBtn = document.getElementById("share");
shareBtn.addEventListener("click", async () => {
  const url = location.href;
  try {
    if (navigator.share) await navigator.share({ title: document.title, url });
    else { await navigator.clipboard.writeText(url); shareBtn.textContent = "تم نسخ الرابط ✓"; }
  } catch {}
});

(window.AKL_DATA ? Promise.resolve(window.AKL_DATA) : fetch("links.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.json()))
  .then(d => { render(d); return equalizeLabels(); })
  .catch(err => {
    document.getElementById("links").textContent = "تعذر تحميل الروابط. تأكد من صحة ملف links.json";
    console.error(err);
  });

// Keep the page fixed like an app: block pinch-zoom and double-tap zoom (iOS Safari ignores user-scalable=no).
["gesturestart", "gesturechange", "gestureend"].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));
document.addEventListener("touchmove", e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
let lastTouch = 0;
document.addEventListener("touchend", e => {
  const now = Date.now();
  if (now - lastTouch < 300 && !e.target.closest("a, button")) e.preventDefault();
  lastTouch = now;
}, { passive: false });

// Make every platform name the same width (start and end lined up), the Arabic way:
// stretch shorter names with kashida (ـ) between joining letters, then fine-tune the last few pixels.
const NON_JOINING_LEFT = "اأإآدذرزوؤةءى";
function isArabicLetter(c) { return /[ء-ي]/.test(c); }
function kashidaSlots(word) {
  const slots = [];
  for (let i = 0; i < word.length - 1; i++)
    if (isArabicLetter(word[i]) && !NON_JOINING_LEFT.includes(word[i]) && isArabicLetter(word[i + 1])) slots.push(i + 1);
  return slots;
}
function stretchWord(word, n) {
  const slots = kashidaSlots(word);
  if (!slots.length || n <= 0) return word;
  // prefer middle slots first
  slots.sort((a, b) => Math.abs(a - word.length / 2) - Math.abs(b - word.length / 2));
  const count = new Map();
  for (let k = 0; k < n; k++) { const s = slots[k % slots.length]; count.set(s, (count.get(s) || 0) + 1); }
  let out = "";
  for (let i = 0; i < word.length; i++) out += "ـ".repeat(count.get(i) || 0) + word[i];
  return out;
}
async function equalizeLabels() {
  const labels = [...document.querySelectorAll(".socials .label")];
  if (labels.length < 2) return;
  try { await document.fonts.ready; } catch {}
  labels.forEach(l => { l.textContent = l.dataset.text || (l.dataset.text = l.textContent); l.style.transform = ""; l.style.display = "inline-block"; l.style.width = "auto"; l.style.textAlignLast = ""; });
  const width = l => l.getBoundingClientRect().width;
  const target = Math.max(...labels.map(width));
  for (const l of labels) {
    const text = l.dataset.text;
    const words = text.split(" ");
    if (words.length > 1) { l.style.width = target + "px"; l.style.textAlignLast = "justify"; l.style.textAlign = "justify"; continue; }
    let n = 0, best = text;
    while (n < 40) {
      const next = stretchWord(text, n + 1);
      if (next === text) break;
      l.textContent = next;
      if (width(l) > target + 0.5) break;
      best = next; n++;
    }
    l.textContent = best;
    const w = width(l);
    if (w > 0 && w < target) { l.style.transformOrigin = "right center"; l.style.transform = `scaleX(${target / w})`; }
    l.style.width = "auto";
  }
  labels.forEach(l => { if (!l.style.textAlignLast) l.style.minWidth = "0"; });
}
let eqTimer; window.addEventListener("resize", () => { clearTimeout(eqTimer); eqTimer = setTimeout(equalizeLabels, 150); });
