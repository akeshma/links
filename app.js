// Reads links.json and builds the page. You normally never need to edit this file.
const ICONS = {
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>'
};
const LABELS = { x: "X", tiktok: "TikTok", instagram: "Instagram", youtube: "YouTube", facebook: "Facebook",
  whatsapp: "WhatsApp", telegram: "Telegram", snapchat: "Snapchat", github: "GitHub", email: "Email", phone: "Phone" };

const el = (tag, attrs = {}, html = "") => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (html) e.innerHTML = html;
  return e;
};

function socialIcon(platform) {
  const p = platform.toLowerCase().trim();
  if (ICONS[p]) return ICONS[p];
  // Brand icons come from simpleicons.org; any platform name listed there works.
  return `<img src="https://cdn.simpleicons.org/${encodeURIComponent(p)}/f2f4f8" alt="" loading="lazy"
           onerror="this.outerHTML=ICONS.link">`;
}

async function main() {
  const res = await fetch("links.json", { cache: "no-cache" });
  const data = await res.json();

  if (data.accent) document.documentElement.style.setProperty("--accent", data.accent);
  if (data.name) { document.getElementById("name").textContent = data.name; document.title = data.name; }
  document.getElementById("bio").textContent = data.bio || "";
  const avatar = document.getElementById("avatar");
  if (data.avatar) { avatar.src = data.avatar; avatar.alt = data.name || ""; } else avatar.remove();

  const socials = document.getElementById("socials");
  for (const s of data.socials || []) {
    if (!s.url) continue;
    const label = LABELS[s.platform?.toLowerCase()] || s.platform;
    socials.append(el("a", { class: "social", href: s.url, target: "_blank", rel: "noopener", "aria-label": label, title: label },
      socialIcon(s.platform || "link")));
  }

  const links = document.getElementById("links");
  for (const l of data.links || []) {
    if (l.heading) { links.append(el("h2", { class: "heading" })).textContent = l.heading; continue; }
    if (!l.url || l.hidden) continue;
    const a = el("a", { class: "link", href: l.url, target: "_blank", rel: "noopener" });
    if (l.image) a.append(el("img", { class: "thumb", src: l.image, alt: "", loading: "lazy" }));
    else a.append(el("span", { class: "thumb icon" }, ICONS.link));
    const text = el("span", { class: "text" });
    text.append(el("span", { class: "title" })); text.firstChild.textContent = l.title || l.url;
    if (l.subtitle) { const sub = el("span", { class: "sub" }); sub.textContent = l.subtitle; text.append(sub); }
    a.append(text, el("span", { class: "arrow" }, ICONS.arrow));
    links.append(a);
  }

  document.getElementById("share").addEventListener("click", async () => {
    const url = location.href;
    if (navigator.share) { try { await navigator.share({ title: document.title, url }); } catch {} }
    else { await navigator.clipboard.writeText(url); document.getElementById("share").textContent = "تم نسخ الرابط ✓"; }
  });
}
main().catch(err => {
  document.getElementById("links").textContent = "تعذر تحميل الروابط. تأكد من صحة ملف links.json";
  console.error(err);
});
