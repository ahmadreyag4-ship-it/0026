# ساختار آدرس‌ها (URL)

## دامنه
آدرس اصلی سایت با دامنه تعیین می‌شود، نه با کد. دامنه با اسم برند را بخرید (مثلاً `htnprime.ir`) و هنگام راه‌اندازی بدهید:

    npm run setup -- --site https://htnprime.ir

این دستور `APP_URL` و `STORE_DOMAIN` را تنظیم می‌کند. sitemap.xml و robots.txt و آدرس canonical صفحه‌ها خودکار از همین مقدار ساخته می‌شوند.

## دسته‌بندی‌ها (هر کدام یک آدرس جدا)
| دسته | آدرس |
|---|---|
| دستگیره هوشمند | /category/smart-handle |
| دستگیره در | /category/door-handle |
| دستگیره کابینت | /category/cabinet-handle |
| تجهیزات هتلی | /category/hotel-equipment |
| سیلندر | /category/cylinder |
| قفل‌ها و یراق‌آلات | /category/locks-hardware |
| گاو صندوق | /category/safe-box |
| قفل استخری و کمد | /category/pool-locker-lock |
| چشمی هوشمند | /category/smart-peephole |
| نگهدارنده در | /category/door-stopper |
| یراق‌آلات ضد حریق | /category/anti-panic-hardware |
| یراق‌آلات کابینت | /category/cabinet-fittings |
| لولای در | /category/door-hinge |

## برندها (هر کدام یک آدرس جدا)
- /brand/htn-prime
- /brand/philips  (فیلیپس)
- /brand/emaks  (ایماکس)

نوشتارهای دیگر مثل `/brand/htn`، `/brand/filips` و `/brand/emack` به آدرس اصلی ریدایرکت دائمی می‌شوند. لینک‌های قدیمی `/?cat=smart` هم به `/category/smart-handle` منتقل می‌شوند.

## تغییر نام آدرس‌ها یا افزودن برند
همه در یک فایل است: `apps/web/lib/routes.ts` (جدول `CATEGORY_URL` و لیست `BRANDS`).
