# ParaRobo Bhubaneswar — Full-stack website

A React + Vite frontend and Node.js + Express API foundation for ParaRobo's Bhubaneswar/Odisha regional website. The visual identity uses a deep forest / emerald / sage palette. The official logo is intentionally not included yet; the current text mark is a temporary placeholder component in `client/src/components/Logo.jsx`.

## Included

- Responsive homepage with hero, company introduction, services, industries, approach, regional coverage, FAQ and enquiry form.
- About, services index, service detail, portfolio placeholder and city landing pages for Bhubaneswar, Cuttack, Puri and Rourkela.
- React Router navigation, motion effects, reduced-motion support and responsive mobile navigation.
- Express API with health check, validated enquiries, rate limiting, CORS, Helmet security headers and JWT-protected admin routes.
- PostgreSQL schema and SQL migration for administrators, enquiries, CMS content, services, portfolio and blog posts.
- Admin login and enquiry management dashboard; CMS APIs for content and services; portfolio management APIs.
- Optional SMTP notification integration. WhatsApp click-to-chat is configured via a frontend environment variable.
- SEO basics: metadata, Open Graph defaults, city/service page routes and deployment notes.

## Requirements

- Node.js 20 or newer (Node 20 LTS recommended)
- npm 10 or newer
- PostgreSQL 15 or newer for enquiry storage and admin functions

## Local setup

1. Extract the ZIP and open the `pararobo-bhubaneswar` folder in VS Code.
2. Install dependencies from the project root:

   ```bash
   npm install
   ```

   The root npm workspace installs dependencies for the client and server. (If the install is interrupted, retry `npm install` from the project root.)

3. Copy environment templates:

   ```powershell
   Copy-Item client/.env.example client/.env
   Copy-Item server/.env.example server/.env
   ```

   On macOS/Linux use `cp client/.env.example client/.env` and `cp server/.env.example server/.env`.

4. Create a PostgreSQL database named `pararobo`, then set `DATABASE_URL` in `server/.env`. Set a unique random `JWT_SECRET` with at least 32 characters. Do not commit `.env` files.
5. Run the SQL migration using a PostgreSQL client against the database:

   ```bash
   psql "$DATABASE_URL" -f server/prisma/migrations/202612240001_init/migration.sql
   ```

   PowerShell alternative: use `psql $env:DATABASE_URL -f server/prisma/migrations/202612240001_init/migration.sql` after loading the value, or execute the migration file using pgAdmin.

6. Configure `ADMIN_BOOTSTRAP_EMAIL` and a unique `ADMIN_BOOTSTRAP_PASSWORD` of at least 14 characters in `server/.env`. Create the initial administrator once:

   ```bash
   npm exec --workspace=server -- node src/bootstrap-admin.js
   ```

7. Add your WhatsApp number to `client/.env` as `VITE_WHATSAPP_NUMBER=91XXXXXXXXXX` (digits only). Leave blank to hide the floating WhatsApp control until the official number is confirmed.
8. Start both applications:

   ```bash
   npm run dev
   ```

   Frontend: http://localhost:5173  
   Backend health: http://localhost:5000/api/health  
   Admin: http://localhost:5173/admin/login

## Admin

The first administrator is created using the one-time bootstrap script. The password is hashed with bcrypt. Admin API requests use a JWT bearer token. The current dashboard supports login, listing enquiries and changing enquiry status. Backend CMS APIs are included for site content and services, and APIs are included for portfolio item creation/listing. A full visual CMS editor for every content type is a later implementation step; the current UI should not be mistaken for a finished editorial CMS.

## Contact form and integrations

- Enquiries are stored in PostgreSQL. If the database is not configured or the migration has not been run, the form returns a visible error; it does not pretend to have saved the lead.
- SMTP is optional. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` and `ENQUIRY_NOTIFICATION_TO` in `server/.env` to send internal notifications. This notification is not an automatic customer confirmation.
- WhatsApp currently uses a prefilled click-to-chat link. WhatsApp Business Platform API credentials and webhook workflows are not connected. These require a verified business account, access token, phone-number ID and webhook setup.
- Google Analytics and Search Console are not connected until property IDs and verification are supplied. Add those only after domain ownership is confirmed.

## Deployment architecture (recommended)

- Frontend: Vercel (Vite static build).
- API: Render or another managed Node.js host.
- Database: managed PostgreSQL with automated backups.
- Domain: configure the exact subdomain only after confirming ownership and spelling of the parent domain. The requested `pararobo.bhubaneshwar.in` and the standard spelling `pararobo.bhubaneswar.in` are different domains; do not configure DNS until confirmed.
- Set `CLIENT_ORIGIN` on the API to the exact production frontend origin. Set `VITE_API_URL` at frontend build time to the API URL.
- Use HTTPS, strong secrets, restricted database access, backups, and a separate staging environment before launch.

## Important launch checklist

- Replace the temporary text logo in `client/src/components/Logo.jsx` with the official logo asset when supplied.
- Confirm legal business name, domain spelling/ownership, official contact number, email, and service claims.
- Confirm factual claims and add only approved portfolio work, credentials and testimonials. No invented metrics, clients, branch address or awards are included.
- Review all website copy with the business owner.
- Add production privacy policy, cookie/analytics consent if required, terms, and applicable data handling notices before collecting real leads.
- Add a visual CMS editor and content-management workflows before representing the admin as a complete no-code CMS.
- Test forms, email delivery, backups, authentication, responsive layout, accessibility and SEO on staging before launch.

## Project structure

```text
client/                 React + Vite frontend
  public/assets/        Static assets and future official logo
  src/components/       Shared UI components
  src/data/             Service and industry content
  src/pages/            Home, About, Services, Portfolio, Admin, Locations
server/                 Express API
  prisma/schema.prisma  Data model
  prisma/migrations/    SQL schema migration
  src/routes/           Public and admin API routes
  src/middleware/       Authentication middleware
docs/                   Project and deployment notes
```

## Sitemap generation

After confirming the exact production domain, run `SITE_URL=https://your-confirmed-domain npm run sitemap` (PowerShell: `$env:SITE_URL="https://your-confirmed-domain"; npm run sitemap`). This generates `client/public/sitemap.xml`. Do not use the example hostname until the parent domain and spelling are verified.


## Bhubaneswar homepage visual direction (December 2026)

The homepage has been redesigned around the approved Odisha-first story: a floating landmark collage in the hero, a Bhubaneswar city introduction, a winding hybrid road infographic, Odisha landmark storytelling, regional sweets, and a transition into ParaRobo's technology capabilities. The visual palette is royal indigo, antique gold and pearl white.

### Install and run locally

From the extracted project root (the folder containing the root `package.json`):

```powershell
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and the API on `http://localhost:5000`. The enquiry form requires the API and a configured PostgreSQL database to submit successfully.

### Image note

The landmark and food photography is loaded from Wikimedia Commons file endpoints. An internet connection is required; if a particular Commons filename changes or is unavailable, replace that image URL in `client/src/components/OdishaJourney.jsx` with an approved image and retain its attribution/licence information.

### Honest-content note

No unverified company metrics, client logos, testimonials, awards or portfolio claims have been added. The Bhubaneswar page describes the city and Odisha at a general level; confirm any specific historical or institutional claims before publishing.

## Final website handoff notes

### Homepage experience

The homepage is built around the Bhubaneswar and Odisha story: cinematic city hero, capital-city introduction, an interactive winding-road journey, Odisha landmark gallery, food and culture feature, ParaRobo introduction, service links, industry coverage, working approach, FAQs and enquiry form.

### WhatsApp enquiries

Set `VITE_WHATSAPP_NUMBER` in `client/.env` to the full international number with digits only (for example `91XXXXXXXXXX`). The enquiry form then displays a direct WhatsApp action that opens a prefilled message. This is click-to-chat; it is not the WhatsApp Business Cloud API and does not send messages automatically.

### Enquiry form and email

The form submits enquiries to the API and stores them in PostgreSQL. Optional SMTP settings in `server/.env` send an internal notification to `ENQUIRY_NOTIFICATION_TO`. The website does not send an automatic acknowledgement email to the person submitting the form.

### Before going live

- Configure a managed PostgreSQL database and set `DATABASE_URL`.
- Run the Prisma migration and create the first administrator using the bootstrap instructions above.
- Set a unique `JWT_SECRET` of at least 32 characters.
- Set the production frontend origin in `CLIENT_ORIGIN` and `VITE_API_URL`.
- Set `VITE_WHATSAPP_NUMBER` if the WhatsApp action is required.
- Add the approved ParaRobo logo, verified portfolio projects, approved contact details and any official social links.
- Review image attribution and confirm that the selected Wikimedia Commons images and licenses are suitable for the final deployment.
- Configure the correct production domain and HTTPS at the hosting provider.

### Verification status for this handoff

Backend JavaScript syntax checks passed during packaging. A full frontend production build and live database/API test could not be completed in the packaging environment because dependency installation did not finish. Run `npm install` followed by `npm run build` on the development machine before deployment. Database-backed admin and enquiry workflows also require a configured PostgreSQL database.
