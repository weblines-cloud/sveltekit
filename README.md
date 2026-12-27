# SvelteKit starter

[![Deploy on Weblines](https://img.shields.io/badge/Deploy%20on-Weblines-25e07a?style=for-the-badge)](https://console.weblines.ir/deploy?repo=https://github.com/weblines-cloud/sveltekit)

A minimal SvelteKit app (Svelte 5, TypeScript, `adapter-node`) with server-side rendering and a form action, ready to deploy on [Weblines Cloud](https://weblines.ir).

- Listens on `0.0.0.0` and the `PORT` env var (default `3000`), which is what Weblines expects.
- `GET /health` answers `200` for health checks.
- Builds from the `Dockerfile` in this repo; runs as the image's non-root `node` user.
- `ADDRESS_HEADER=x-forwarded-for` is set, so `getClientAddress()` is the visitor's IP, not the proxy's.
- Environment variables use SvelteKit 3's `src/env.ts` (`defineEnvVars`). `GREETING` is declared there and read when the app starts (`$app/env/private`): change it and restart, no rebuild. A variable that is not declared in `src/env.ts` is not read at runtime.

## Deploy

Click **Deploy on Weblines** above, or in the console: **New service → Custom app → Git repo**, paste `https://github.com/weblines-cloud/sveltekit`, keep port `3000`.

## Run locally

```bash
npm install
npm run dev
```

---

<div dir="rtl">

## قالبِ SvelteKit

قالبِ آماده‌ی SvelteKit (Svelte 5، TypeScript و `adapter-node`) با رندرِ سمتِ سرور و یک form action، برای دیپلوی روی [ابر وب‌لاینز](https://weblines.ir).

- روی `0.0.0.0` و پورتِ متغیرِ `PORT` گوش می‌دهد (پیش‌فرض `3000`)؛ همان چیزی که وب‌لاینز انتظار دارد.
- مسیرِ `/health` برای بررسیِ سلامت جوابِ `200` می‌دهد.
- با `Dockerfile` ِ همین ریپو build می‌شود و با کاربرِ غیر root ِ `node` اجرا می‌شود.
- `ADDRESS_HEADER=x-forwarded-for` تنظیم شده، پس `getClientAddress()` آیپیِ واقعیِ بازدیدکننده است، نه پروکسی.
- متغیرهای محیطی با روشِ SvelteKit 3 در `src/env.ts` (`defineEnvVars`) تعریف می‌شوند. `GREETING` آنجا تعریف شده و موقعِ شروعِ اپ از `$app/env/private` خوانده می‌شود: تغییرش بدهید و Restart کنید، build ِ دوباره لازم نیست. متغیری که در `src/env.ts` نیامده، موقعِ اجرا خوانده نمی‌شود.

### دیپلوی

روی دکمه‌ی **Deploy on Weblines** بزنید، یا در کنسول: **سرویس جدید ← اپلیکیشن ← گیت**، آدرسِ `https://github.com/weblines-cloud/sveltekit` را بدهید و پورت را `3000` بگذارید.

</div>
