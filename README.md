# ليرة 963: موقع سعر الليرة السورية

الموقع مبني بـ [Astro](https://astro.build) و Tailwind، وبيطلع صفحات HTML جاهزة (منيحة لغوغل والمشاركة)
وبيجيب الأسعار مباشرة من واجهة ليرتي (liraty.com/api/v1) كل 5 دقايق.

## التشغيل على جهازك
```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # الموقع الجاهز بمجلد dist/
```

## وين كل شي
| المكان | شو فيه |
|---|---|
| `src/pages/` | الصفحات: الرئيسية، `en/`، `roznama/`، `en/roznama/` |
| `src/components/sections/` | كل قسم بالصفحة الرئيسية component لحالو (الهيرو، الحاسبة، الدهب، الخريطة…) |
| `src/i18n/ui.ar.json` و `ui.en.json` | نصوص الصفحة بالعربي والإنكليزي (نفس المفاتيح) |
| `src/i18n/app-ar.js` و `app-en.js` | نصوص الجافاسكربت (`TX`) والجمع والصيغ اللي بتختلف بين اللغتين |
| `src/scripts/app.js` | كود الصفحة التفاعلي، مشترك بين اللغتين |
| `src/styles/legacy.css` | ستايل الموقع الأصلي، و`tw.css` فيه Tailwind (بدون reset) وألوان الهوية |
| `public/` | الملفات الثابتة: الخطوط، الصور، `sw.js`، `rz.js`، `data/daily.csv` |
| `scripts/` | سكربتات GitHub Actions: الأرشيف اليومي، صورة المشاركة، التيليغرام |

لإضافة نص جديد: حطّو بـ `ui.ar.json` و `ui.en.json` بنفس المفتاح، واستعملو بالـ component متل `{t.my_key}`.

## النشر
كل push على `main` بيبني الموقع وبينشرو على GitHub Pages (`.github/workflows/deploy.yml`).
الأرشيف اليومي (`archive.yml`) بيحدّث `public/data/daily.csv` وصورة المشاركة، وبعدين بيعيد النشر.
إعداد Pages لازم يكون: **Settings → Pages → Source: GitHub Actions**.

## الخط
خط «حيّاكم الله» المجاني من syrian.zone، قريب من خط الهوية الرسمي «قمرة».

## شروط ليرتي
الواجهة مجانية، حد 60 طلب بالدقيقة لكل جهاز، ولازم نذكر «ليرتي (liraty.com)» مع رابط. الموقع عم يذكرها تحت.

## License

Copyright (c) 2026 Safwat Hakeem. All rights reserved. See [LICENSE](LICENSE).
جميع الحقوق محفوظة.
