# Website Plan (MVP)

Goal: a minimal, excellent website for T-RoL (Technologies of Robot Learning) presenting B2B robot learning solutions. Ship small, then add to it.

## Stack
Same architecture as our other sites:
- **Vite + React + TypeScript**, hash routing (works on GitHub Pages without server config).
- **Firebase**: Firestore for content, Storage for images and video stills, Auth (email + password) for the back-office.
- **Back-office**: a separate app (own entry point and bundle, `noindex`), served at `/admin/`.
- **Hosting**: GitHub Pages via a GitHub Actions workflow, at `https://dovskyrick.github.io/t-rol/`.
- **Domain**: `t-rol.com` is registered; connecting it comes after the MVP.
- **Contact**: Formspree form. The form ID comes from a repository variable (`VITE_FORMSPREE_ID`), never hard-coded.

## Repository layout
```
docs/             planning documents (this file, ROADMAP.md, HIL-setup.md)
website/          Vite project: public site (src/) and back-office (src/admin/, admin/index.html)
.github/          deploy workflow
```

## Public site: pages
1. **Home**: one-line value statement, short intro, three solution cards, flagship project video or still, "Get in touch" button.
2. **Solutions**: teleoperation and data collection, policy training and evaluation, hardware integration for low-cost arms, workshops.
3. **Projects**: the chess-playing arm as the flagship case study (what it does, how it learns, photos and video). Labelled as an in-house project.
4. **Roadmap**: the `ROADMAP.md` content as a timeline, edited in the back-office.
5. **About**: what T-RoL is, the founder, how we work.
6. **Contact**: short form (name, email, organisation, message) plus a privacy note.
7. **Privacy**: what the form collects, why, who processes it (Formspree), how to request deletion.

## Back-office
- Login (email + password, admin UIDs listed in Firestore rules).
- Edit: home texts, solutions, projects (title, summary, body, media), roadmap phases and status, about.
- Upload images to Storage.
- The public site falls back to bundled default content if Firestore is empty or unreachable.

## Firestore model
One document per section under `site/`; lists are stored as `{ items: [...] }` in display order.
- `site/home`, `site/about`: text fields.
- `site/solutions`: title, summary, points.
- `site/projects`: name, tagline, status, body, image, published.
- `site/roadmap`: heading, status (`in progress` / `planned` / `long term` / `done`), text.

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
- [x] Scaffold `website/` with public site and back-office entry points.
- [x] Home, Solutions, Projects, Roadmap, About, Contact, Privacy with default content.
- [x] Back-office editing for all sections.
- [x] GitHub Pages deploy workflow.
- [ ] Firebase project and admin account (see `HIL-setup.md`).
- [ ] Flagship project media.
- [ ] Later: connect `t-rol.com`.
