# HIL — Firebase Hosting + t-rol.com

Production runs on **Firebase Hosting** (`t-rol.com`); GitHub Pages remains available as a staging
surface for feature branches (`https://dovskyrick.github.io/t-rol/`). Complete `docs/HIL-setup.md`
first if the Firebase project and back-office are not set up yet. `website/firebase.json` and Vite
are ready: `public` is `dist`, and the default base path is `/` (no `BASE_PATH` for Firebase). The
project is `t-rol-1c82f`.

## 1. [x] Firebase project
The Firebase project is `t-rol-1c82f` (web config already in `website/src/lib/firebase-config.ts`).
Set up the back-office in `docs/HIL-setup.md` §3 if not done yet.

## 2. [x] Turn on Hosting
Firebase console → your project → Build → Hosting → Get started. Click through the wizard, but
skip the `firebase init` / `firebase deploy` commands shown at the end.

## 3. [x] Deploys
Live at **https://t-rol-1c82f.web.app** (and `/admin/`). Pushes to `main` deploy live through
`.github/workflows/firebase-hosting-merge.yml`; pull requests get temporary preview URLs through
`.github/workflows/firebase-hosting-pull-request.yml`. The GitHub Actions secret
`FIREBASE_SERVICE_ACCOUNT_T_ROL` is configured.

## 4. [ ] Connect t-rol.com
Firebase console → Hosting → **Add custom domain** → `t-rol.com`. Repeat for `www.t-rol.com`,
set to redirect to `t-rol.com`. Firebase shows the DNS records to use.

## 5. [ ] DNS
At your registrar → DNS settings, **delete** the old GitHub Pages records (the four
`185.199.x.153` A records and the `www` CNAME to `dovskyrick.github.io`) and any parking records.
Add exactly the records Firebase showed: usually a TXT record for verification and A/ALIAS records
for `@`, plus what it lists for `www`. Wait for Firebase to say *Connected*; HTTPS can take a few hours.

## 6. [ ] Authorized login domains
Firebase console → Authentication → Settings → Authorized domains: make sure `t-rol.com` and
`www.t-rol.com` are listed (`t-rol-1c82f.web.app` and `.firebaseapp.com` usually are). Otherwise
the `/admin/` sign-in fails.

## 7. [ ] Smoke-test
Open `https://t-rol.com` and `https://t-rol.com/admin/`, sign in, save one change, confirm it
appears on the public site.

## 8. [ ] GitHub Pages staging
Keep `.github/workflows/deploy-pages.yml` for feature branches: pushes to any branch other than
`main` publish the build to `https://dovskyrick.github.io/t-rol/` as a shared test surface.
`main` only deploys to Firebase. Do not point `t-rol.com` to GitHub Pages. Update the Privacy page
text that says the site is hosted on GitHub Pages to say Firebase Hosting.
