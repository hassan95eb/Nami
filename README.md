# Nami

پرتفولیوی مجسمه‌سازی سه‌زبانهٔ پریسا نامی، پیاده‌سازی‌شده با Next.js، Tailwind CSS و خروجی کاملاً استاتیک.

## اجرا

```bash
npm install
npm run dev
```

## ساخت خروجی استاتیک

```bash
npm run build
```

فایل‌های نهایی در پوشهٔ `out/` ساخته می‌شوند.

مسیرهای قابل ایندکس سایت:

- `/fa/` نسخهٔ فارسی
- `/en/` نسخهٔ انگلیسی
- `/tr/` نسخهٔ ترکی

برای canonical، sitemap و `hreflang` صحیح روی دامنهٔ نهایی، متغیر زیر را در Vercel تنظیم کنید. اگر تنظیم نشود، آدرس Production پروژهٔ Vercel به‌صورت خودکار استفاده می‌شود:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

اطلاعات متنی و تصاویر مجسمه‌ها در `lib/content.ts` و محتوای صفحات در `lib/pages.ts` قرار دارند. صفحهٔ `/[locale]/portfolio/` عکس‌های موجود در `public/images/selected-works/` را نمایش می‌دهد. نام مجموعه یا دستهٔ هنری جدید فقط بر اساس محتوای تأییدشدهٔ هنرمند اضافه شود.

## استقرار روی Vercel

مخزن را در Vercel وارد کنید. Vercel پروژه را به‌عنوان Next.js تشخیص می‌دهد و با اجرای `npm run build` خروجی استاتیک را منتشر می‌کند. تنظیم `output: "export"` در `next.config.ts` فعال است.
