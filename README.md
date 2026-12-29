# Meridian Health — Hospital Management System (front-end demo)

Pure HTML + CSS + JavaScript. Open `index.html` by double-clicking it — no server, no build step.

- 32 modules, each with full CRUD: list (search, filter, sort, pagination), detail view, create/edit forms with validation, delete with confirmation. Protected modules (admissions, bills, payments, birth & death records, subscriptions, subscription payments) are never erased — they are Cancelled/Reversed with a required reason. The audit log is automatic and read-only.
- One bed never holds two patients (enforced in the admissions form and on save).
- Bills sum every charge line into the total.
- Dashboard KPIs are computed live from the stored data.
- Export/import all data as JSON from "Export / import" in the sidebar.
- Public pages (Home, About, Features, Services, Contact), pricing (PKR 6,000/month), demo sign-up, demo login with a role switcher, tenant dashboard and super admin panel. No real passwords or card details are collected.
- The "Do you want to make this DYNAMIC?" banner and header button explain the upgrade path to Flask + PostgreSQL.

## Files
- `index.html` — shell (sidebar, header, main area)
- `css/style.css` — design system (CSS variables, responsive, print styles)
- `js/ui.js` — helpers (escaping, icons, toasts, modals)
- `js/modules-a.js`, `js/modules-b.js` — schemas for all 32 modules + role permissions
- `js/seed.js` — realistic sample data
- `js/data.js` — the only file touching localStorage (swap for an API later)
- `js/crud.js` — generic CRUD engine
- `js/crud-api.js` — exposes the engine as `window.CRUDAPI`
- `js/app.js` — router, dashboard, public/SaaS pages, events

## Notes
Data lives only in this browser (localStorage). The demo login accepts any name; the role switcher changes which modules the sidebar shows.