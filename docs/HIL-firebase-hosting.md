# HIL — Firebase Hosting + t-rol.com

Move the site from GitHub Pages (`https://dovskyrick.github.io/t-rol/`) to **Firebase Hosting**.
Complete `docs/HIL-setup.md` first if the Firebase project and back-office are not set up yet.
`website/firebase.json` and Vite are already configured: `public` is `dist`, and the default base
path is `/` (no `BASE_PATH` needed for Firebase).

## 1. [ ] Firebase project
Use the same Firebase project as the back-office (`docs/HIL-setup.md` §3), or create one if needed.
Note its project ID.

## 2. [ ] Turn on Hosting
Firebase console → your project → Build → Hosting → Get started. Click through the wizard, but
skip the `firebase init` / `firebase deploy` commands shown at the end.

## 3. [ ] First deploy
Either deploy from your machine, inside `website/`:
```bash
npx firebase-tools login
npx firebase-tools use <project-id>
npm ci && npm run build
npx firebase-tools deploy --only hosting
```
Or add a GitHub Actions workflow (same pattern as `dovskyrick/nhecus`
`.github/workflows/firebase-hosting-merge.yml`) with the service-account secret
`FIREBASE_SERVICE_ACCOUNT_T_ROL` and project ID from step 1.

When it succeeds, check **https://<project-id>.web.app** and **/admin/**.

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
`www.t-rol.com` are listed (`<project-id>.web.app` and `.firebaseapp.com` usually are). Otherwise
the `/admin/` sign-in fails.

## 7. [ ] Smoke-test
Open `https://t-rol.com` and `https://t-rol.com/admin/`, sign in, save one change, confirm it
appears on the public site.

## 8. [ ] Retire GitHub Pages
Once Firebase is live: remove or disable `.github/workflows/deploy-pages.yml`, then repo
Settings → Pages → Unpublish site / source *None*. The `BASE_PATH` repo variable is no longer
needed. Also update the Privacy page text that says the site is hosted on GitHub Pages.
