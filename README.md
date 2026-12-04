# RD Dental Care — Next.js Luxury Website Revamp

A complete multi-page Next.js App Router starter for the RD Dental Care / GV Dental Care brand.

## Included routes
- `/` Home
- `/about` About the organisation
- `/services` All services
- `/services/[slug]` Individual treatment pages (15)
- `/team` Dental team
- `/clinics` Four clinic locations
- `/academy` RD Dental Academy
- `/home-care-dentistry` Home care dentistry
- `/contact` Contact and enquiry form
- `/sitemap.xml` and `/robots.txt`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Design and styling
- Next.js App Router + TypeScript
- Tailwind CSS v4 utility classes
- Framer Motion reveal component
- Lucide React icons
- No component CSS files; `app/globals.css` only loads Tailwind and sets base document defaults.
- Supplied organisation logo stored at `public/images/rd-dental-logo.webp`.

## Before production launch
1. Confirm all service names and descriptions against the latest source website; the individual service page copy is deliberately conservative where the original detail could not be verified.
2. Confirm clinician roster, qualifications and current availability.
3. Replace temporary Unsplash image URLs with licensed clinic-owned photography and optimise them locally.
4. Connect the contact form to a secure server-side endpoint, CRM or SMTP service. The current form opens the visitor's email application and is a working prototype, not a server submission.
5. Verify branch details, phone numbers, WhatsApp links, Google review feed and map pins with the client.
6. Add permanent redirects for any changed legacy URLs before switching DNS.
7. Add consent and privacy copy as required by the client's policies.
