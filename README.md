> **V24** · [Panduan analitik, IndexNow dan rilis](V24.md). [Profil CV Mars Electronics](public/profil-cv-mars-electronics.pdf).

> **V23** · [Panduan rilis](RILIS-V23.md). Pengajuan servis, katalog, dan cek status menggunakan WhatsApp. Petunjuk formulir email berikut hanya berlaku untuk versi lama. Gunakan Node 24.

# Mars Electronics: official website

Company website for **CV MARS ELECTRONICS**, an electronics repair business in Cilodong, Depok.
Bilingual (Indonesian default at `/`, English at `/en/`), built with Astro, TypeScript and
Tailwind CSS, deployed to Cloudflare Workers.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Astro 7 (static pages, one server route) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4, design tokens in `src/styles/global.css` |
| Runtime / hosting | Cloudflare Workers + static assets (`@astrojs/cloudflare`) |
| Forms | `POST /api/request-service/` Worker endpoint |
| Spam protection | Cloudflare Turnstile, honeypot, minimum fill time, origin check |
| Email delivery | Resend HTTP API (swap in `src/lib/mail.ts`) |
| Fonts | Hanken Grotesk, Onest, IBM Plex Mono, self-hosted via Fontsource |
| Database / CMS | None in V1 (D1 / R2 are planned for later phases) |

## Where to edit content

Everything business-related lives outside the components:

| File | What it holds |
| --- | --- |
| `src/config/site.ts` | Legal name, contact, address, hours, owner, logo, gallery, Google rating |
| `src/config/services.ts` | Service categories (ID/EN). Only AC is marked as periodic service |
| `src/config/track-record.ts` | Google review excerpts and repair cases (real data only) |
| `src/i18n/id.ts`, `src/i18n/en.ts` | All page copy. Both files share one type, so missing keys fail the build |
| `src/i18n/routes.ts` | URL slugs per language |

### Dropping in real assets

- **Logo**: put the official file in `public/brand/` and set `site.logo.src` (e.g. `"/brand/logo.svg"`).
  Until then the header shows the company name as text. The logo is never redrawn.
- **Owner photo**: save to `public/images/owner/hartoyo.webp` (4:5, at least 960×1200) and set
  `site.owner.photo`. The placeholder is replaced automatically.
- **Workshop / repair photos**: add files to `public/images/work/` and list them in `site.gallery`
  with ID/EN alt text. The "documentation in progress" panels switch to a photo grid.
- **Opening days**: set `site.hours.days` (schema.org day names) once confirmed. Day names then
  appear in structured data. Hours already show everywhere.
- **Social image**: `public/og-default.png` is an interim text-only image; regenerate it with the
  real logo when available.

## Local development

```bash
npm install
cp .env.example .env          # optional, for the Turnstile site key
npm run dev                   # http://localhost:4321 (CSP is not applied in dev)
```

Production-like preview on the Workers runtime (applies CSP and `_headers`):

```bash
printf 'TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA\n' > .dev.vars
npm run preview               # builds, then runs `wrangler dev`
```

In `astro dev`, the form endpoint accepts submissions without Turnstile or Resend and logs the
payload to the console. In production both secrets are required; without them the endpoint
returns 503 and the page offers WhatsApp as a fallback.

## Checks

```bash
npm run check                 # astro check (TypeScript + templates)
npm run build                 # production build
```

## Environment variables

| Name | Kind | Required | Purpose |
| --- | --- | --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | public, **build time** | built in | Renders the Turnstile widget. The production key is the default in `astro.config.mjs`; override it in `.env` (e.g. the test key) for local work |
| `TURNSTILE_SECRET_KEY` | Worker secret | yes in prod | Verifies Turnstile tokens |
| `RESEND_API_KEY` | Worker secret | yes in prod | Sends request notifications |
| `MAIL_TO` | Worker var | no | Default `mars@marselectronics.co.id` |
| `MAIL_FROM` | Worker var | no | Must be on a domain verified in Resend |

## Deploying to Cloudflare Workers

1. **Domain on Cloudflare.** Add `marselectronics.co.id` as a zone in Cloudflare. `.co.id` domains
   cannot be transferred to Cloudflare Registrar, so keep the registrar and change the
   nameservers there to the two Cloudflare nameservers shown in the dashboard.
2. **Business email.** Enable Cloudflare Email Routing and forward `mars@marselectronics.co.id`
   to the owner's inbox.
3. **Turnstile.** Create a widget for `marselectronics.co.id` (and `www`), note the site key and
   secret key.
4. **Resend.** Verify `marselectronics.co.id` as a sending domain (Resend gives DNS records to add
   in Cloudflare) and create an API key.
5. **Secrets.**
   ```bash
   npx wrangler login
   npx wrangler secret put TURNSTILE_SECRET_KEY
   npx wrangler secret put RESEND_API_KEY
   ```
6. **Build and deploy** (the site key is read at build time):
   ```bash
   npm run deploy   # the production site key is built in
   ```
7. **Custom domain.** Uncomment the `routes` block in `wrangler.jsonc` and deploy again, or attach
   the domain under *Workers & Pages → mars-electronics-web → Settings → Domains & Routes*.
8. Submit `https://marselectronics.co.id/sitemap.xml` in Google Search Console and update the
   website field on the Google Business Profile, Instagram bio and LinkedIn page.

For Git-based deploys (Workers Builds), set the build command to `npm run build`, the deploy
command to `npx wrangler deploy`.

## Security notes

- Content Security Policy is generated by Astro with hashes for every inline script and style; no
  `unsafe-inline`. Allowed third parties: Turnstile and the Google Maps embed only.
- `public/_headers` adds `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS and
  long-lived caching for hashed assets.
- The form endpoint validates and sanitises every field server-side (`src/lib/request.ts`), caps
  the body at 6 MB, accepts only JPG/PNG/WEBP/PDF attachments up to 5 MB, and rejects cross-site
  posts via Astro's origin check.
- Legal identifiers (NIB, NPWP) are intentionally not published.

## Content rules (keep these when editing)

No invented clients, logos, staff, certifications, statistics or coverage areas. Reviews are
labelled as 2021 to 2023 history. Corporate work is presented as an opportunity, not as existing
contracts. The healthcare client stays anonymous. Prices are never shown publicly.

## Roadmap hooks

The public site is static and data-driven, so later phases can be added alongside it without a
rebuild: service tracking and a customer dashboard (D1), media and CMS (R2 / EmDash), quotations
and invoices, technician management.

## Ulasan Google dan rating opsional (V26.1)

Tautan **Baca ulasan** membuka profil Maps. **Berikan ulasan** membuka formulir
Google untuk Mars Electronics (Official). Keduanya berfungsi tanpa kunci API.
Alamatnya ada di `src/config/site.ts` dalam `social.googleMaps` dan
`googleReviews.writeUrl`. Saat memperbarui data manual, cek profil bisnis dan
ubah `rating`, `count` serta `checkedAt` bersamaan. Jangan salin hasil API ke repo.

### Mengaktifkan rating otomatis

1. Di [Google Cloud](https://console.cloud.google.com/), pilih proyek Mars,
   periksa penagihan dan aktifkan **Places API (New)**. Batasi kunci khusus
   server ke API tersebut. Periksa kuota, harga Place Details Enterprise dan
   peringatan anggaran sebelum aktivasi. Peringatan anggaran tidak menghentikan tagihan.
2. Di Cloudflare, buka **Workers & Pages → mars-electronics-web → Settings →
   Variables and Secrets**. Tambahkan `GOOGLE_PLACES_API_KEY` sebagai **Secret**
   pada Worker produksi saat rilis siap. Jangan simpan kunci di Git atau di variabel PUBLIC.
   Place ID publik untuk Mars sudah diatur melalui `GOOGLE_PLACE_ID` di
   `wrangler.jsonc`. Pastikan konfigurasi Worker memuat binding `RATING_LIMIT`.
3. Sesudah rilis, buka beranda atau portofolio di domain utama. Gulir ke rating
   dan periksa respons `/api/google-rating/` di tab Network. Jika `live: true`,
   angka dari Google menggantikan data manual dan tanggal manual menghilang.
   Akses langsung ke endpoint, preview dan localhost selalu memakai data manual.
4. Saat ada gangguan atau kuota habis, tanggal dan angka manual tetap tampil.
   Hapus Secret tersebut untuk menonaktifkan pembaruan otomatis.

Browser hanya meminta rating sekali saat panel terlihat. Worker hanya meminta
`rating,userRatingCount` dan tidak menyimpan respons Google. Batas dua permintaan
per menit per lokasi Cloudflare mengurangi lonjakan, tanpa menjamin batas
biaya bulanan. Cek penggunaan di Google Cloud.
[Panduan Places](https://developers.google.com/maps/documentation/places/web-service/policies)
dan [batas Cloudflare](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).

### Verifikasi

Setelah `npm run build`, jalankan `node scripts/test-google-rating.mjs`,
`node scripts/security-check.mjs` dan `npm run search:check`. Pengujian rating
memakai respons simulasi. Di Cloudflare, periksa juga `/metrics-frame/` pada
halaman laptop setelah izin analitik diberikan. Pastikan respons memuat
`Cache-Control: no-store, no-transform` dan tidak disisipi beacon Cloudflare.
Jika masih disisipi, kecualikan hanya jalur ini pada aturan Web Analytics.
Pertahankan CSP iframe dan analitik di halaman utama.
