# website: t-rol.com

Vite + React + TypeScript + Firebase. Public site at `/`, back-office at `/admin/` (separate entry point and bundle).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173 (back-office: /admin/)
```

## Where things live
- `src/data/defaults.ts`: built-in content, shown until the back-office saves its own.
- `src/lib/content.ts`: reads `site/{home,about,solutions,projects,roadmap}` from Firestore.
- `src/admin/`: back-office (email + password). `fields.ts` defines what each section can edit.
- `firestore.rules`, `storage.rules`: admin UID list; keep both identical.

## Deploy
Push to `main` → GitHub Actions → GitHub Pages (`.github/workflows/deploy-pages.yml`).
Setup steps: `../docs/HIL-setup.md`.
