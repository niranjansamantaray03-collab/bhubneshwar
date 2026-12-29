# API reference

Base URL (local): `http://localhost:5000/api`

## Public
- `GET /health` — API and database status.
- `POST /enquiries` — validated public enquiry; persists to PostgreSQL.
- `GET /services` — published services.
- `GET /content/:key` — public CMS content key.

## Admin (Bearer JWT required except login)
- `POST /admin/login` — `{ "email": "...", "password": "..." }`.
- `GET /admin/me` — current token claims.
- `GET /admin/enquiries` — list latest enquiries; optional `?status=new`.
- `PATCH /admin/enquiries/:id` — `{ "status": "contacted" }`.
- `GET /admin/content` — list CMS content.
- `PUT /admin/content/:key` — `{ "value": { ... } }`.
- `GET /admin/services` — list all services.
- `POST /admin/services` — create service.
- `PATCH /admin/services/:id` — update service fields.
- `GET /admin/portfolio` — list portfolio items.
- `POST /admin/portfolio` — create portfolio item.

Enquiry statuses: `new`, `contacted`, `in_progress`, `converted`, `closed`.
