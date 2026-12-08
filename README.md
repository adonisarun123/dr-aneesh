# Dr Aneesh M K – Orthopaedic Surgeon website

Next.js 16 (App Router, TypeScript, Tailwind v4) marketing site with an appointment request form backed by Neon Postgres. Deploys to Netlify.

## Run locally

```bash
cp .env.example .env.local   # then set DATABASE_URL
npm install
npm run db:migrate           # creates appointment_requests table
npm run dev
```

## Where things live

| What | Where |
| --- | --- |
| All site content (doctor, practice, treatments, FAQs) | `src/content/data.ts` |
| Content types | `src/content/types.ts` |
| Content access (swap this for a CMS later) | `src/lib/content.ts` |
| Appointment form server action | `src/app/actions.ts` |
| DB schema / migration | `db/schema.sql`, `scripts/migrate.mjs` |
| JSON-LD (Physician, MedicalClinic, FAQPage, MedicalWebPage, Breadcrumb) | `src/lib/jsonld.ts` |
| llms.txt / llms-full.txt (GEO) | `src/lib/llms.ts`, `src/app/llms*.txt/route.ts` |
| sitemap, robots, manifest, OG image | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx` |

## Placeholders

Any `null` field in `src/content/data.ts` is a detail not yet confirmed by the practice
(address, phone, hours, qualifications, registration, photo…). The site shows
"To be confirmed" for these and **leaves them out of JSON-LD and llms.txt**.
Details come from his Practo and St. John's profiles (sources listed in `src/content/data.ts`). Fill the rest in with real, verified data only. Also review the treatment list
and the draft privacy policy before launch.

Photos: put files in `public/images/` and set `doctor.photo` (`src`, `alt`, `width`, `height`).

## Netlify

Netlify detects Next.js and uses its OpenNext adapter automatically. Set these environment variables in the Netlify site:

- `DATABASE_URL` – Neon pooled connection string
- `NEXT_PUBLIC_SITE_URL` – the production URL, e.g. `https://draneesh.in` (used for canonicals, sitemap, JSON-LD)

## Viewing appointment requests

Until the patient-management app exists, query Neon directly:

```sql
SELECT created_at, full_name, phone, email, preferred_date, service_slug, message, status
FROM appointment_requests WHERE status <> 'spam' ORDER BY created_at DESC;
```
