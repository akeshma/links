# صفحة الروابط | Bio links

الموقع: https://akeshma.github.io/links/

## كيف أضيف أو أعدّل رابطاً؟ (بدون برمجة)

1. افتح ملف **links.json** في هذا المستودع على GitHub.
2. اضغط أيقونة القلم ✏️ (Edit).
3. عدّل ثم اضغط **Commit changes**. تظهر التغييرات على الموقع خلال دقيقة تقريباً.

### إضافة رابط جديد
انسخ هذا داخل قائمة `"links"` (وضع فاصلة `,` بين كل رابط والذي بعده):

```json
{ "title": "اسم الرابط", "subtitle": "وصف قصير (اختياري)", "url": "https://example.com" }
```

- `image`: صورة مصغرة اختيارية. ارفع الصورة إلى مجلد `assets` ثم اكتب `"image": "assets/اسم-الصورة.png"`.
- `"hidden": true` يخفي الرابط دون حذفه.
- عنوان فاصل بين الروابط: `{ "heading": "خدماتنا" }`

### إضافة حساب تواصل اجتماعي
داخل قائمة `"socials"`:

```json
{ "platform": "whatsapp", "url": "https://wa.me/9665XXXXXXXX" }
```

أسماء المنصات المدعومة: `tiktok`, `instagram`, `x`, `youtube`, `facebook`, `whatsapp`, `telegram`, `snapchat`, `github`, `email` (استخدم `mailto:you@example.com`), `phone` (استخدم `tel:+966...`). أي اسم موجود في simpleicons.org يعمل أيضاً.

### تغيير الشعار أو الاسم أو اللون
- `name` الاسم، `bio` النبذة، `avatar` مسار الشعار، `accent` لون التمييز (مثال `#f5c518`).

### تنبيه
إذا اختفت الروابط بعد التعديل، فغالباً هناك فاصلة ناقصة أو زائدة. الصق محتوى الملف في https://jsonlint.com للتحقق.
