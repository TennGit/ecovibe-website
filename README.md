# ecovibe.space

Company site for EcoVibe, built with [Astro](https://astro.build) and deployed to GitHub Pages.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

- Pages live in `src/pages/[...lang]/` and are generated for English (`/`), Dutch (`/nl/`) and Chinese (`/zh/`).
- Copy for services, products, case studies, pricing and company info is in `src/data/`; shared UI strings in `src/i18n/ui.ts`.
- Founder photo and LinkedIn URL: `src/data/company.ts`.
- `/sitemap.xml` is generated from the same data, with hreflang alternates.
- Pushing to `main` builds, deploys and notifies IndexNow (`.github/workflows/deploy.yml`). The repository's Pages source must be set to **GitHub Actions**.

## Contact form

The form posts to a Cloudflare Worker in `worker/` that emails the enquiry via Resend and sends the visitor a confirmation. Nothing is stored.

```bash
cd worker
npm install
npm test
npx wrangler secret put RESEND_API_KEY
npx wrangler deploy          # serves https://forms.ecovibe.space/contact
```

Requirements: `ecovibe.space` is a zone on the Cloudflare account, and the domain is verified as a sending domain in Resend. The site uses `PUBLIC_CONTACT_ENDPOINT` if set, otherwise `https://forms.ecovibe.space/contact`.
