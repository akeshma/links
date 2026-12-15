# Handover — صفحة روابط AkeshLab

وثيقة تسليم لصفحة الروابط (Link in bio) الخاصة بـ **AkeshLab | مختبر العكش**. تشرح كيف بُنيت الصفحة، وكيف تُنشر وتُعدَّل، وتحتوي في آخرها على الكود المصدري الكامل.

| البند | القيمة |
|---|---|
| الموقع | https://akeshma.github.io/links/ |
| المستودع | https://github.com/akeshma/links (عام، الفرع `main`) |
| الاستضافة | GitHub Pages من جذر الفرع `main` |
| آخر إيداع وقت كتابة الوثيقة | `28adcfd` |
| التاريخ | 2026-12-15 |
| التقنيات | HTML + CSS + JavaScript عادي، بدون أي إطار عمل أو خطوة بناء (build) |

---

## 1. نظرة عامة

صفحة واحدة ثابتة (static) بخلفية كحلية وآثار دوائر إلكترونية، تعرض:

1. شعار AkeshLab الأفقي (نسخة `on-dark`).
2. نبذة بالعربي وسطر إنجليزي.
3. أزرار حسابات التواصل (يوتيوب، إنستغرام، تيك توك، إكس) مع اسم الحساب.
4. قائمة روابط مع عناوين فاصلة (حالياً: محاكي استقرارية الشبكة).
5. الشعار «من النظرية إلى التجربة» وزر «مشاركة الصفحة».

كل المحتوى في ملف واحد هو `links.json`. لا يحتاج صاحب الموقع لمس HTML أو CSS أو JS لإضافة رابط أو تغيير نص.

## 2. بنية المستودع

```
links/
├── index.html            هيكل الصفحة + وسوم Open Graph / Twitter
├── style.css             التنسيق
├── app.js                يبني الصفحة من links.json
├── links.json            المحتوى (الملف الوحيد الذي يُعدَّل عادةً)
├── site.webmanifest      إعدادات PWA (الاسم، الألوان، الأيقونات)
├── README.md             دليل التعديل بالعربي
├── brand/
│   ├── tokens.css        ألوان وخطوط الهوية (متغيرات --akl-*)
│   └── tokens.json       نفس الهوية بصيغة JSON
└── assets/
    ├── logo/             الشعار: أفقي، أفقي بالعربي، مكدّس، الرمز — نسخ on-dark و on-light (SVG/PNG/WebP)
    ├── avatar/           صور الملف الشخصي للمنصات (كحلي، أصفر، فاتح، رمز، باسم عربي) 512px
    ├── banner/           غلاف 1500×500 (لـ X وغيرها)
    ├── social/           صورة المعاينة og-image 1200×630
    ├── icons/            favicon و apple-touch-icon وأيقونات PWA (192/512/maskable)
    ├── platform-icons/   أيقونات المنصات SVG تُستخدم كقناع (mask)
    ├── fonts/            خطوط Cairo و Inter و Righteous مستضافة ذاتياً (woff2) + fonts.css
    └── grid-simulator.png  صورة مصغرة لرابط المحاكي
```

## 3. كيف تعمل الصفحة

1. `index.html` يحمّل `brand/tokens.css` (الذي يستورد `assets/fonts/fonts.css`) ثم `style.css`، ثم `app.js` في آخر الصفحة.
2. `app.js` يجلب `links.json?t=<timestamp>` مع `cache: "no-store"` حتى يظهر أي تعديل فوراً دون مسح ذاكرة المتصفح.
3. الدالة `render()` تملأ: الشعار، النبذة، أزرار `socials`، وبطاقات `links` (مع `heading` كعنوان فاصل و`hidden` للإخفاء).
4. أيقونات المنصات تُرسم بـ CSS mask (`--icon`) فتأخذ لون النص وتتحول للأصفر عند المرور.
5. إن لم يُكتب `handle` يُستخرج اسم الحساب من آخر جزء في الرابط (`@electro_service0`)، أو من `mailto:`/`tel:`.
6. `equalizeLabels()` تجعل أسماء المنصات بعرض واحد بالطريقة العربية: تضيف كشيدة (ـ) بين الحروف المتصلة حتى أقرب عرض، ثم تضبط الفرق الأخير بـ `scaleX`. تُعاد عند تغيير حجم النافذة.
7. زر المشاركة يستخدم `navigator.share` إن توفّر، وإلا ينسخ الرابط.
8. في الجوال تُقفل خاصية التكبير (pinch و double-tap) لتتصرف الصفحة كتطبيق.

إن فشل تحميل `links.json` (غالباً فاصلة ناقصة) تظهر رسالة: «تعذر تحميل الروابط. تأكد من صحة ملف links.json».

## 4. مرجع `links.json`

| الحقل | النوع | الوصف |
|---|---|---|
| `logo` | نص | مسار ملف الشعار (استخدم نسخ `on-dark`) |
| `logo_alt` | نص | النص البديل للشعار |
| `bio` | قائمة نصوص | أسطر النبذة بالعربي |
| `bio_en` | نص | السطر الإنجليزي تحت النبذة |
| `socials[]` | قائمة | `platform`، `label`، `url`، و`handle` و`hidden` اختياريان |
| `links[]` | قائمة | `title`، `subtitle`، `url`، `image`، `hidden`؛ أو `{ "heading": "..." }` كعنوان فاصل |
| `slogan` / `slogan_en` | نص | الشعار أسفل الصفحة |

المنصات التي لها أيقونة: `youtube`, `instagram`, `tiktok`, `x`, `facebook`, `telegram`, `whatsapp`, `github`، و`email` و`phone` (أيقونة مدمجة). أي منصة أخرى تأخذ أيقونة رابط عامة.

## 5. الحسابات والروابط الحالية

| المنصة | الرابط |
|---|---|
| يوتيوب | https://www.youtube.com/@electroservice |
| إنستغرام | https://www.instagram.com/electro_service0/ |
| تيك توك | https://www.tiktok.com/@electro_service00 |
| إكس | https://x.com/Electro_Servic0 |
| محاكي استقرارية الشبكة | https://akeshma.github.io/grid-stability/ |

عند تغيير أسماء الحسابات إلى `akeshlab` يكفي تعديل الروابط في `links.json`.

## 6. الهوية البصرية

| الاسم | القيمة | الاستخدام |
|---|---|---|
| navy | `#0B1220` | الخلفية الرئيسية |
| navy-2 | `#121B2E` | البطاقات والأزرار |
| yellow | `#FFC107` | البرق، التمييز، الشريط السفلي، حدود عند المرور |
| green | `#16A34A` | آثار الدوائر، خطوط العناوين الفاصلة |
| line | `#2A3550` | الحدود |
| muted | `#8A94A8` | النص الثانوي |

الخطوط: **Cairo** للعربي (400/700)، **Inter** للنص الإنجليزي (400/600/700)، **Righteous** للسطر الإنجليزي للشعار. كلها مستضافة ذاتياً بترخيص SIL OFL.

قواعد الهوية: لا يُعاد تلوين الشعار أو كتابته، نسخ `on-dark` للخلفيات الداكنة، وتجنّب وضع حرف «و» مباشرة بجانب كلمة لاتينية بخط Cairo (يشبه حرف g).

## 7. النشر والتعديل

- **النشر:** أي إيداع على `main` يُنشر تلقائياً عبر GitHub Pages خلال دقيقة تقريباً. لا توجد خطوة بناء.
- **تعديل المحتوى:** من GitHub افتح `links.json` ← أيقونة القلم ← عدّل ← Commit changes.
- **تعديل الكود:** عند تغيير `style.css` أو `app.js` أو `tokens.css` غيّر رقم الإصدار `?v=20261211a` في `index.html` (مثلاً إلى تاريخ اليوم) حتى لا تعرض المتصفحات النسخة القديمة.
- **التجربة محلياً:** شغّل خادماً بسيطاً من مجلد المستودع، مثل `python3 -m http.server 8000` ثم افتح `http://localhost:8000`. فتح `index.html` مباشرة كملف لن يعمل لأن `fetch` لا يقرأ `links.json` من `file://`.
- **التحقق من JSON:** عند اختفاء الروابط الصق محتوى الملف في https://jsonlint.com.
- **صورة المعاينة:** بعد تغيير `og-image` قد تحتاج المنصات (واتساب، X، فيسبوك) لإعادة جلب المعاينة؛ استخدم أداة Sharing Debugger في فيسبوك.

## 8. ملاحظات ومهام مقترحة

- `app.js` يدعم `window.AKL_DATA` و`window.AKL_ICONS` لتمرير البيانات أو الأيقونات دون ملفات، مفيد للمعاينة أو التضمين.
- `index.html` يحتوي `<style>` صغيراً مضمّناً لمنع التمرير الأفقي، يمكن نقله إلى `style.css`.
- لإضافة واتساب أو بريد أضف عنصراً في `socials` (أمثلة في README).
- لا توجد إحصائيات زيارات؛ يمكن إضافة أداة مثل GoatCounter أو Plausible بسطر واحد في `index.html` عند الحاجة.

## 9. الكود المصدري الكامل

كل الملفات المكتوبة يدوياً منسوخة هنا كما هي في المستودع عند الإيداع `28adcfd`. الصور والخطوط (`assets/`) ملفات ثنائية وغير منسوخة هنا، و`assets/fonts/fonts.css` ملف مولَّد من حزم Fontsource (قواعد `@font-face` فقط) فلم يُنسخ.

### 9.1 `index.html`

هيكل الصفحة والوسوم الوصفية (SEO / مشاركة).

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>AkeshLab | مختبر العكش ⚡</title>
<meta name="description" content="مختبر م. موسى العكش — هندسة القوى الكهربائية والإلكترونيات، إنترنت الأشياء، تجارب وإصلاح أعطال. Power • Electronics • IoT • Repair">
<meta name="theme-color" content="#0B1220">

<link rel="icon" href="assets/icons/favicon.ico" sizes="any">
<link rel="icon" href="assets/icons/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">

<link rel="preload" href="assets/fonts/cairo-arabic-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="brand/tokens.css?v=20261211a">
<link rel="stylesheet" href="style.css?v=20261211a">
<style>html,body{overflow-x:hidden;touch-action:pan-y}.logo{max-width:100%;height:auto}</style>

<meta property="og:type" content="website">
<meta property="og:site_name" content="AkeshLab">
<meta property="og:title" content="AkeshLab | مختبر العكش ⚡">
<meta property="og:description" content="من النظرية إلى التجربة — Power • Electronics • IoT • Repair">
<meta property="og:url" content="https://akeshma.github.io/links/">
<meta property="og:image" content="https://akeshma.github.io/links/assets/social/og-image-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="شعار AkeshLab — مختبر م. موسى العكش">
<meta property="og:locale" content="ar_AR">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://akeshma.github.io/links/assets/social/og-image-1200x630.png">
</head>
<body>
<svg class="circuit" aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
  <g fill="none" stroke="currentColor" stroke-width="3">
    <path d="M0 120h120l40-40h80"/><circle cx="254" cy="80" r="12"/>
    <path d="M0 200h90l60 60h40"/><circle cx="204" cy="260" r="12"/>
    <path d="M0 520h70l70-70h70"/><circle cx="224" cy="450" r="12"/>
    <path d="M0 640h110"/><circle cx="124" cy="640" r="12"/>
    <path d="M1440 80h-260l-40 40h-60"/><circle cx="1066" cy="120" r="12"/>
    <path d="M1440 230h-200"/><circle cx="1226" cy="230" r="12"/>
    <path d="M1440 560h-150l-60 60h-70"/><circle cx="1146" cy="620" r="12"/>
    <path d="M1440 760h-120l-50 50h-50"/><circle cx="1206" cy="810" r="12"/>
  </g>
</svg>

<main class="page">
  <header class="profile">
    <img id="logo" class="logo" src="assets/logo/logo-horizontal-on-dark.svg" alt="AkeshLab — مختبر م. موسى العكش" width="440" height="140">
    <p id="bio" class="bio"></p>
  </header>

  <nav id="socials" class="socials" aria-label="حسابات التواصل"></nav>
  <section id="links" class="links"></section>

  <footer class="foot">
    <p class="slogan"><b>⚡</b> <span id="slogan">من النظرية إلى التجربة</span></p>
    <p id="slogan-en" class="slogan-en" dir="ltr">From Theory to Practice · AkeshLab</p>
    <button id="share" class="share" type="button">مشاركة الصفحة</button>
  </footer>
</main>
<div class="bar" aria-hidden="true"></div>
<script src="app.js?v=20261211a"></script>
</body>
</html>
```

### 9.2 `style.css`

التنسيق والتخطيط.

```css
/* AkeshLab links page. Colours and fonts come from brand/tokens.css */
* { box-sizing: border-box; }
html, body { margin: 0; max-width: 100%; overflow-x: hidden; }
img, svg { max-width: 100%; }
body {
  min-height: 100vh;
  background: var(--akl-navy);
  color: var(--akl-white);
  font-family: var(--akl-font-arabic);
  overflow-x: hidden;
}
.circuit {
  position: fixed; inset: 0; width: 100%; height: 100%;
  color: var(--akl-green); opacity: .28; pointer-events: none; z-index: 0;
}
.page {
  overflow-wrap: anywhere;
  position: relative; z-index: 1;
  width: 100%; max-width: 520px; margin: 0 auto;
  padding: 44px 18px 48px; text-align: center;
}
.logo { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
.bio { margin: 22px 0 28px; line-height: 1.95; font-size: 16px; color: #DCE2EC; }
.bio .en { font-family: var(--akl-font-body); font-size: 14px; color: var(--akl-muted); direction: ltr; unicode-bidi: isolate; }

.socials, .links { display: flex; flex-direction: column; gap: 12px; }
.links { margin-top: 12px; }

.btn {
  display: flex; align-items: center; gap: 14px;
  min-height: 60px; padding: 12px 18px;
  background: color-mix(in srgb, var(--akl-navy-2) 92%, transparent);
  border: 1px solid var(--akl-line); border-radius: var(--akl-radius);
  color: var(--akl-white); text-decoration: none; text-align: start;
  transition: border-color .15s, transform .15s, background .15s;
}
.btn:hover, .btn:focus-visible {
  border-color: var(--akl-yellow); transform: translateY(-2px); outline: none;
  background: var(--akl-navy-2);
}
.btn .ico {
  width: 24px; height: 24px; flex: none; background: currentColor;
  -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat;
}
.btn:hover .ico, .btn:focus-visible .ico { color: var(--akl-yellow); }
.btn .label { flex: 1; font-weight: 700; font-size: 17px; }
.btn .handle {
  margin-inline-start: auto; font: 600 14px var(--akl-font-body); color: var(--akl-muted);
  direction: ltr; unicode-bidi: isolate; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0;
}

.card .thumb { width: 52px; height: 52px; border-radius: var(--akl-radius-sm); object-fit: cover; flex: none; }
.card .thumb.icon { display: grid; place-items: center; background: color-mix(in srgb, var(--akl-green) 18%, transparent); color: var(--akl-green); }
.card .thumb.icon svg { width: 24px; height: 24px; }
.card .text { flex: 1; min-width: 0; }
.card .title { display: block; font-weight: 700; font-size: 17px; }
.card .sub { display: block; font-size: 14px; color: var(--akl-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card .arrow { color: var(--akl-muted); flex: none; }

.heading {
  display: flex; align-items: center; gap: 12px;
  margin: 22px 0 2px; font-size: 15px; font-weight: 700; color: var(--akl-muted);
}
.heading::before, .heading::after { content: ""; flex: 1; height: 2px; background: var(--akl-green); opacity: .7; border-radius: 2px; }

.foot { margin-top: 36px; }
.slogan { margin: 0; font-size: 16px; color: #DCE2EC; }
.slogan b { color: var(--akl-yellow); }
.slogan-en { margin: 6px 0 22px; font: 400 14px var(--akl-font-brand); color: var(--akl-muted); }
.share {
  font: 600 14px var(--akl-font-arabic); color: var(--akl-muted); background: transparent; cursor: pointer;
  border: 1px solid var(--akl-line); border-radius: var(--akl-radius-pill); padding: 9px 22px; min-height: 40px;
}
.share:hover, .share:focus-visible { color: var(--akl-white); border-color: var(--akl-yellow); outline: none; }
.bar { position: relative; z-index: 1; height: 8px; background: var(--akl-yellow); }

@media (min-width: 768px) {
  .page { padding-top: 72px; }
  .circuit { opacity: .4; }
}
@media (max-width: 480px) {
  .circuit { opacity: .16; }
  .page { padding: 24px 14px 32px; }
  .logo { max-width: 320px; }
  .bio { margin: 16px 0 20px; font-size: 15px; line-height: 1.8; }
  .socials, .links { gap: 10px; }
  .btn { min-height: 54px; padding: 10px 16px; }
  .heading { margin-top: 16px; }
  .foot { margin-top: 26px; }
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }

/* App-like on phones: no pinch/double-tap zoom, no text auto-resize, no rubber-band sideways */
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; touch-action: pan-y; overscroll-behavior: none; }
body, a, button { touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
.page { padding-top: max(24px, env(safe-area-inset-top)); padding-bottom: max(32px, env(safe-area-inset-bottom)); }
@media (min-width: 768px) { .page { padding-top: 72px; } }
button { font-size: 16px; }

/* Line up platform names: one shared column sized to the longest name, text ends on the same line */
.socials { display: grid; grid-template-columns: auto auto minmax(0, 1fr); }
.socials .btn { display: grid; grid-template-columns: subgrid; grid-column: 1 / -1; column-gap: 14px; }
.socials .btn .label { text-align: end; }
.socials .btn .handle { margin-inline-start: 0; text-align: end; justify-self: end; max-width: 100%; }
@supports not (grid-template-columns: subgrid) {
  .socials .btn { grid-template-columns: 24px 5.2em minmax(0, 1fr); }
}
```

### 9.3 `app.js`

يقرأ links.json ويبني الصفحة، زر المشاركة، قفل التكبير، وتمديد الكشيدة.

```js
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
```

### 9.4 `links.json`

المحتوى: النبذة، الحسابات، الروابط، الشعار.

```json
{
  "logo": "assets/logo/logo-horizontal-on-dark.svg",
  "logo_alt": "AkeshLab — مختبر م. موسى العكش",

  "bio": [
    "هندسة القوى الكهربائية والإلكترونيات ⚡",
    "إنترنت الأشياء IoT 🌐",
    "تجارب وإصلاح أعطال 🛠️"
  ],
  "bio_en": "Power • Electronics • Arduino • ESP32 🔧",

  "socials": [
    { "platform": "youtube",   "label": "يوتيوب",   "url": "https://www.youtube.com/@electroservice" },
    { "platform": "instagram", "label": "إنستغرام", "url": "https://www.instagram.com/electro_service0/" },
    { "platform": "tiktok",    "label": "تيك توك",  "url": "https://www.tiktok.com/@electro_service00" },
    { "platform": "x",         "label": "إكس",      "url": "https://x.com/Electro_Servic0" }
  ],

  "links": [
    { "heading": "مشاريع وأدوات" },
    {
      "title": "محاكي استقرارية الشبكة",
      "subtitle": "محاكاة تردد الشبكة 60 هرتز",
      "url": "https://akeshma.github.io/grid-stability/",
      "image": "assets/grid-simulator.png"
    }
  ],

  "slogan": "من النظرية إلى التجربة",
  "slogan_en": "From Theory to Practice · AkeshLab"
}
```

### 9.5 `site.webmanifest`

إعدادات تثبيت الصفحة كتطبيق (PWA).

```json
{
  "name": "AkeshLab | مختبر العكش",
  "short_name": "AkeshLab",
  "description": "مختبر م. موسى العكش — Power • Electronics • IoT • Repair",
  "lang": "ar",
  "dir": "rtl",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "background_color": "#0B1220",
  "theme_color": "#0B1220",
  "icons": [
    { "src": "assets/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "assets/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "assets/icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

### 9.6 `brand/tokens.css`

ألوان وخطوط الهوية كمتغيرات CSS.

```css
/* AkeshLab brand tokens — v1.0 (2026-12-10). Source: AkeshLab Brand Guidelines v1.1 */
@import url("../assets/fonts/fonts.css");

:root {
  /* Core colours */
  --akl-navy:        #0B1220;  /* main background (dark) / "Akesh" + flask on light */
  --akl-yellow:      #FFC107;  /* bolt, highlights, primary buttons */
  --akl-green:       #16A34A;  /* "Lab", circuit traces, success */
  --akl-green-dark:  #0F7A35;  /* green ON yellow backgrounds only */
  --akl-light:       #F4F6F8;  /* light background */
  --akl-white:       #FFFFFF;

  /* Supporting neutrals (from banners/templates) */
  --akl-navy-2:      #121B2E;  /* cards on navy */
  --akl-line:        #2A3550;  /* borders / dividers on navy */
  --akl-muted:       #8A94A8;  /* secondary text on navy */
  --akl-muted-2:     #55607A;  /* placeholder / disabled */

  /* Typography */
  --akl-font-brand:  "Righteous", system-ui, sans-serif;            /* English headings / wordmark-like text */
  --akl-font-arabic: "Cairo", "Tahoma", system-ui, sans-serif;      /* Arabic (use weight 700 for headings) */
  --akl-font-body:   "Inter", "Cairo", system-ui, sans-serif;       /* body text, buttons, tagline */

  /* Shape */
  --akl-radius-sm: 10px;
  --akl-radius:    16px;
  --akl-radius-pill: 999px;
  --akl-shadow: 0 8px 24px rgba(0, 0, 0, .35);
}
```

### 9.7 `brand/tokens.json`

نفس الهوية بصيغة JSON للمصممين والأدوات.

```json
{
  "name": "AkeshLab",
  "version": "1.0",
  "date": "2026-12-10",
  "colors": {
    "navy":       { "hex": "#0B1220", "use": "main dark background; 'Akesh' and flask outline on light backgrounds" },
    "yellow":     { "hex": "#FFC107", "use": "bolt, accents, primary buttons, avatar ring" },
    "green":      { "hex": "#16A34A", "use": "'Lab' in the wordmark, circuit traces, success" },
    "green_dark": { "hex": "#0F7A35", "use": "green on yellow backgrounds only (contrast)" },
    "light":      { "hex": "#F4F6F8", "use": "light background" },
    "white":      { "hex": "#FFFFFF", "use": "text and flask on navy" },
    "navy_2":     { "hex": "#121B2E", "use": "cards/buttons on navy" },
    "line":       { "hex": "#2A3550", "use": "borders and dividers on navy" },
    "muted":      { "hex": "#8A94A8", "use": "secondary text on navy" }
  },
  "fonts": {
    "brand_english": { "family": "Righteous", "weight": 400, "use": "English headings; never re-type the logo, use the SVG" },
    "arabic":        { "family": "Cairo", "weights": [400, 700], "use": "all Arabic text; 700 for headings" },
    "body":          { "family": "Inter", "weights": [400, 600, 700], "use": "body, buttons, tagline (600 + letter-spacing .12em)" }
  },
  "rules": [
    "Use the logo files as-is (SVG); do not recolour, stretch or re-type the wordmark.",
    "Dark pages: *-on-dark logo files. Light pages: *-on-light files.",
    "Arabic text is right-to-left: set dir=\"rtl\" on Arabic blocks, or on the whole page if Arabic-first.",
    "Avoid putting the Arabic letter و directly beside Latin words in Cairo (its shape reads like 'g').",
    "Keep clear space around the logo of at least the bolt's height."
  ]
}
```

### 9.8 `README.md`

دليل التعديل بالعربي لصاحب الموقع.

~~~~markdown
# AkeshLab | صفحة الروابط

الموقع: https://akeshma.github.io/links/

## كيف أضيف أو أعدّل رابطاً؟ (بدون برمجة)

1. افتح ملف **links.json** في هذا المستودع على GitHub.
2. اضغط أيقونة القلم ✏️ (Edit).
3. عدّل ثم اضغط **Commit changes**. تظهر التغييرات على الموقع خلال دقيقة تقريباً.

### إضافة رابط جديد (مثل محاكي الشبكة)
انسخ هذا داخل قائمة `"links"` (ضع فاصلة `,` بين كل رابط والذي بعده):

```json
{ "title": "اسم الرابط", "subtitle": "وصف قصير (اختياري)", "url": "https://example.com" }
```

- `image`: صورة مصغرة اختيارية. ارفع الصورة إلى مجلد `assets` ثم اكتب `"image": "assets/اسم-الصورة.png"`.
- `"hidden": true` يخفي الرابط دون حذفه.
- عنوان فاصل بين الروابط: `{ "heading": "خدماتنا" }`

### إضافة حساب تواصل اجتماعي
داخل قائمة `"socials"` (تظهر كأزرار كبيرة أعلى الصفحة):

```json
{ "platform": "whatsapp", "label": "واتساب", "url": "https://wa.me/9665XXXXXXXX", "handle": "تواصل معنا" }
```

- المنصات التي لها أيقونة: `youtube`, `instagram`, `tiktok`, `x`, `facebook`, `telegram`, `whatsapp`, `github`، وأيضاً `email` (مع `mailto:`) و `phone` (مع `tel:`).
- `handle` اختياري: النص الرمادي على يسار الزر. إن تركته يُؤخذ تلقائياً من الرابط (مثل `@electro_service0`).
- عند تغيير اسم الحساب إلى `akeshlab` غيّر الرابط فقط، مثل `https://www.instagram.com/akeshlab/`.

### النبذة والشعار
- `bio`: أسطر النبذة بالعربي، `bio_en`: السطر الإنجليزي.
- `slogan` و `slogan_en`: الشعار أسفل الصفحة.
- `logo`: ملف الشعار. كل نسخ الشعار في `assets/logo/` (استخدم نسخ `on-dark` لأن الخلفية داكنة).
- ألوان وخطوط الهوية في `brand/tokens.css`.

### تنبيه
إذا اختفت الروابط بعد التعديل، فغالباً هناك فاصلة ناقصة أو زائدة. الصق محتوى الملف في https://jsonlint.com للتحقق.

### ملاحظة للمطوّر
عند تعديل `style.css` أو `app.js` غيّر رقم الإصدار `?v=...` في `index.html` حتى لا تعرض المتصفحات النسخة القديمة المخزّنة. تعديل `links.json` لا يحتاج ذلك.
~~~~
