# Setup steps (manual)

## 1. Go live on GitHub Pages
- [ ] Merge the website branch into `main`.
- [ ] Settings → Pages → Source: **GitHub Actions**.
- [ ] Open https://dovskyrick.github.io/t-rol/ after the workflow finishes.

## 2. Contact form
- [ ] Create a Formspree form (or reuse the existing inbox).
- [ ] Settings → Secrets and variables → Actions → Variables: add `VITE_FORMSPREE_ID`.
- [ ] Re-run the deploy workflow.

## 3. Firebase (back-office)
- [ ] Create a Firebase project; add a Web app.
- [ ] Paste its web config into `website/src/lib/firebase-config.ts`.
- [ ] Enable Firestore, Storage, and Email/Password sign-in.
- [ ] Open `/admin/`, use "Set / forgot password", sign in, copy the UID shown.
- [ ] Add the UID to `website/firestore.rules` and `website/storage.rules`, then publish both rules.

## 4. Content
- [ ] In the back-office, About & contact: founder name, contact email, location.
- [ ] Projects: upload a photo of the flagship arm.

## Later: custom domain
- [ ] Point `t-rol.com` to GitHub Pages and set the `BASE_PATH` variable to `/`.
- [ ] Or move hosting to Firebase Hosting with `t-rol.com`: see [HIL-firebase-hosting.md](HIL-firebase-hosting.md).
