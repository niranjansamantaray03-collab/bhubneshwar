# Project handoff — ParaRobo Bhubaneswar

## Product decisions captured
- Brand displayed as ParaRobo; official logo to be supplied later.
- Positioning: “Your Technology Partner in Odisha.”
- Visual direction: emerald / deep forest / sage, premium and futuristic, advanced but restrained animation.
- Audience: startups, SMEs and enterprises.
- Homepage-first experience with About and Portfolio pages; no separate Contact page.
- Services index plus individual service SEO routes.
- Regional coverage: Bhubaneswar, Cuttack, Puri and Rourkela.
- No fabricated statistics, client logos, testimonials, team profiles, awards or case studies.
- Stack: React/Vite, Node/Express, PostgreSQL.
- Admin: login, enquiry inbox and status updates; backend CMS endpoints included.
- Enquiry form: name, email, phone, company, service and message; no budget/timeline; no customer auto-confirmation.
- WhatsApp click-to-chat now; Business API integration pending credentials and verification.
- SMTP notification capability pending configuration.

## Pending owner inputs
1. Confirm whether the intended domain is `pararobo.bhubaneshwar.in` or `pararobo.bhubaneswar.in`, and confirm control of the parent domain.
2. Provide official logo file.
3. Provide official WhatsApp number and SMTP sender/recipient details.
4. Confirm legal privacy/contact details and approved company/service descriptions.
5. Provide Google Analytics and Search Console IDs after domain verification.
6. Confirm whether service descriptions and city coverage wording are approved.

## Current implementation status
- Frontend routes and responsive styling implemented.
- Enquiry API and database persistence implemented.
- Admin login, enquiry list and status update implemented.
- CMS API foundation for site content and service records implemented.
- Portfolio API foundation implemented; public portfolio intentionally remains an honest “in preparation” state.
- Blog table exists in the database; blog editor/routes/UI are not implemented yet.
- No third-party credentials, domain DNS, live database or hosting account connected.
- Automated browser/E2E tests and production deployment have not been run.
