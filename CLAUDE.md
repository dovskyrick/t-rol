# CLAUDE.md — T-RoL

T-RoL stands for **Technologies of Robot Learning**: a robot learning solutions brand presenting B2B services. Always present the name that way.

## Publication standard (applies to everything)
This repository is public and is part of the company's external communication. Treat every file, plan, code comment, commit message and PR description as if a prospective client, partner or investor will read it.

- Write in a professional, confident, understated voice. Keep it composed and serious throughout.
- Planning documents are written as published plans, not internal notes. Context from conversations stays in conversations; carry over only the resulting decisions, phrased for an external audience.
- Every claim must be accurate and verifiable. Never invent clients, partners, logos, testimonials, metrics, awards, certifications, team members or legal entity details.
- Until the company is registered, refer to T-RoL as a brand; no legal suffix or registration data.
- Never commit personal data (address, ID/tax numbers, phone, personal email, bank details) or secrets. Firebase web config and admin UIDs are fine. Form IDs come from repository variables.

## Project
- `docs/` — roadmap and website plan. Keep planning Markdown here, separate from the code.
- `website/` — Vite + React + TypeScript + Firebase, same architecture as `dovskyrick/nhecus` and `dovskyrick/dovsky` (`dovsky-alt/`). Public site at `/`, back-office at `/admin/`. Deploy: GitHub Pages. See `website/README.md`.
- Roadmap sections are 34 words each. `website/src/data/defaults.ts` mirrors `docs/ROADMAP.md`; keep them in sync.
- The flagship demonstrator is the chess-playing arm **Luigi Cole Kölnmanne**. Its development happens in `dovskyrick/chess-arm`: read it for status updates, never modify it. Describe its capabilities only as far as they actually exist there.
