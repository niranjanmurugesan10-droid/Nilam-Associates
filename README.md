# G. Kumaran – Professional Services Website

A responsive React + Vite website for a documentation and registration assistance service.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in this project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## Pages

- Home: `/`
- About: `/about`
- Services: `/services`
- Individual service details: `/services/:serviceId`
- How it works: `/how-it-works`
- Contact: `/contact`

The navigation updates pages without a full reload. Vercel direct-route refreshes are handled by `vercel.json`; configure equivalent SPA fallbacks when using another static host.

## Client profile photo

The supplied screenshots show the business catalogue and a logo/profile graphic, but do not contain a clear portrait photo of G. Kumaran. A neutral placeholder is currently used.

When you receive the actual client portrait:
- Save it as `public/images/g-kumaran-profile.jpg`
- In `src/main.jsx`, change the profile image source from `/images/g-kumaran-profile.svg` to `/images/g-kumaran-profile.jpg`
- Keep the image reasonably high resolution and use a portrait crop.

## Contact number

The WhatsApp and call actions are configured for `+91 98433 36980`.

## Important before publishing

- Confirm the final business/brand name and address.
- Confirm the exact services offered and the correct Tamil service names.
- Add the actual client portrait and any approved service images.
- Add verified business hours and location if they should appear publicly.
- The site provides enquiry and general process guidance; it does not claim to provide legal advice or guarantee government approvals.
- The enquiry form opens WhatsApp with a pre-filled message. It does not store submissions in a database.
- Hosting, domain, backend storage, analytics and admin dashboard are not included.
