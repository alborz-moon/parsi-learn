# ParsiLearn – Preview (Next.js + mock data)

Frontend preview of the ParsiLearn proposal. All data is mock data in `lib/data.ts`; nothing is persisted and no backend is needed.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy on Vercel
1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel choose **Add New → Project**, import the repo. Framework preset: **Next.js** (auto-detected). No environment variables needed.
3. Click **Deploy**.

Or with the CLI: `npx vercel` then `npx vercel --prod`.

## What is included
- Home, course catalog (search/filter), course detail with demo checkout
- Student, instructor and admin panels (interactive mock actions)
- Certificate verification page (sample IDs: PL-2026-000124, PL-2026-000087, PL-2026-000051)
- Persian/English with RTL/LTR, EUR/USD/IRR (mock rates), light/dark theme, PWA manifest
- Proposal summary page
- Mock sign-in (any email/password, choose role) and a 4-step registration wizard with identity-document step
- Pricing/subscription plans (monthly/yearly), news list and article pages, support (tickets + FAQ)
- Lesson player mock (speed, quality, subtitles, Q&A), timed sample exam with auto-grading
- Printable certificate page (`/certificate/PL-2026-000124`), sitemap.xml and robots.txt

## Not included (needs real implementation)
ASP.NET Core API, SQL Server, authentication, Skyroom, payment gateways, real certificate issuing.
