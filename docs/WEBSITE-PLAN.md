# Website Plan (MVP)

Goal: a minimal, excellent website for T-RoL (Technologies of Robot Learning) presenting B2B robot learning solutions. Ship small, then add to it.

## Stack
Same architecture as our other sites:
- **Vite + React + TypeScript**, hash routing (works on GitHub Pages without server config).
- **Firebase**: Firestore for content, Storage for images and video stills, Auth (email + password) for the back-office.
- **Back-office**: a separate app with its own entry point, served at `/admin/`.
- **Hosting**: GitHub Pages via a GitHub Actions workflow, at `https://dovskyrick.github.io/t-rol/`.
- **Domain**: `t-rol.com` is registered; connecting it comes after the MVP.
- **Contact**: Formspree form. The form ID comes from a repository variable (`VITE_FORMSPREE_ID`), never hard-coded.

## Repository layout
```
docs/         planning documents (this file, ROADMAP.md)
website/      public site (Vite app)
backoffice/   back-office (Vite app, built into website output under /admin/)
.github/      deploy workflow
```

## Public site: pages
1. **Home**: one-line value statement, short intro, three solution cards, flagship project video or still, "Get in touch" button.
2. **Solutions**: teleoperation and data collection, policy training and evaluation, hardware integration for low-cost arms, workshops.
3. **Projects**: the chess-playing arm as the flagship case study (what it does, how it learns, photos and video). Labelled as an in-house project.
4. **Roadmap**: rendered from `ROADMAP.md` content, edited in the back-office.
5. **About**: what T-RoL is, the founder, how we work.
6. **Contact**: short form (name, email, organisation, message) plus a privacy note.
7. **Privacy**: what the form collects, why, who processes it (Formspree), how to request deletion.

## Back-office
- Login (email + password, admin UIDs listed in Firestore rules).
- Edit: home texts, solutions, projects (title, summary, body, media), roadmap phases and status, about.
- Upload images to Storage.
- The public site falls back to bundled default content if Firestore is empty or unreachable.

## Firestore model
- `site/home`, `site/about`: text fields.
- `solutions/{id}`: title, summary, order.
- `projects/{id}`: title, summary, body, media URLs, order, published.
- `roadmap/{id}`: heading, text, status (`in progress` / `planned` / `long term` / `done`), order.

## Design
- Clean, technical, light theme; one accent colour; a single sans-serif typeface.
- Real photos and video of our own hardware only; no stock imagery.
- Fast: no trackers, no cookie banner needed, images compressed.
- Responsive down to phone width.

## Content rules
- Every statement is accurate and verifiable: no invented clients, logos, testimonials, metrics, awards, certifications or team members.
- No legal company details (suffix, registration number) until the company is registered.
- Describe services as available on request; pilots are scoped individually.

## MVP checklist
- [ ] Scaffold `website/` and `backoffice/`, shared Firebase config.
- [ ] Home, Solutions, Projects, About, Contact, Privacy with default content.
- [ ] Back-office editing for all sections.
- [ ] GitHub Pages deploy workflow.
- [ ] Flagship project media.
- [ ] Later: connect `t-rol.com`, Roadmap page.
