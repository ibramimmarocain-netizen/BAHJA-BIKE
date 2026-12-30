BAHJA BIKE v24.1 — حزمة نشر Netlify Functions

ما الذي تغير؟
- لم نغير واجهة BAHJA BIKE أو route.json أو GPX أو الصور أو التسجيلات الصوتية.
- نقلنا ملفات الموقع الثابتة إلى public/ حتى لا يتم نشر ملفات مصدر الوظائف كملفات عامة.
- أبقينا وظيفة الملاحة في netlify/functions/bike-directions.js.
- عدّلنا netlify.toml ليشير إلى public كمجلد النشر وإلى netlify/functions كمجلد الوظائف.

مهم جداً:
رفع ZIP من نافذة Drop new files في صفحة Preview هو نشر يدوي للملفات، ولا يشغّل عملية build التي تقوم بتجهيز Netlify Functions. لذلك لا تضغط Publish new version لهذا ZIP بالطريقة القديمة وتتوقع أن تعمل الوظيفة.

طريقة النشر الموصى بها:
1. أنشئ مستودع GitHub خاصاً جديداً للمشروع.
2. ارفع محتويات هذه الحزمة إلى جذر المستودع مع الحفاظ على المجلدات public وnetlify وdocs، وكذلك ملف netlify.toml في الجذر.
3. في Netlify افتح Add new project ثم Import an existing project، واختر GitHub والمستودع.
4. إعدادات البناء:
   Base directory: اتركه فارغاً (جذر المستودع)
   Build command: اتركه فارغاً
   Publish directory: public
   Functions directory: netlify/functions
5. في Netlify > Project configuration > Environment variables / Keys and secrets تأكد أن HEIGIT_API_KEY له قيمة في Production / Live app، وأن نطاق Functions مفعّل.
6. ابدأ النشر من GitHub-connected project. عندها يعالج Netlify مجلد الوظائف أثناء build.
7. بعد نجاح النشر، اختبر رابط الوظيفة:
   https://YOUR-SITE/.netlify/functions/bike-directions
   فتح الرابط في المتصفح باستخدام GET سيعيد 405 Method not allowed وهذا متوقع؛ الوظيفة تقبل POST فقط. الاختبار الكامل يتم من زر الملاحة داخل التطبيق.

لا تضع قيمة HEIGIT_API_KEY في أي ملف أو داخل index.html. يجب أن تبقى في إعدادات Netlify السرية.
لا تحذف VITE_MAPBOX_ACCESS_TOKEN القديم؛ هذه النسخة لا تحتاجه لمسار HeiGIT الحالي.
احتفظ بنسخة v24 الأصلية كنسخة احتياطية.
