# HIL — What's left

## 1. [ ] Finish t-rol.com HTTPS
- [ ] Firebase console → Hosting: wait for `t-rol.com` to show **Connected** and HTTPS provisioned.
- [ ] Add/fix `www.t-rol.com` DNS and redirect to `t-rol.com` if wanted.
- [ ] Confirm `https://t-rol.com` and `https://t-rol.com/admin/` load.

## 2. [ ] Enable Firebase back-office
- [x] Firebase console → Enable **Firestore**, **Storage**, and **Authentication → Email/Password**.
- [ ] Authentication → Settings → Authorized domains: add `t-rol.com` and `www.t-rol.com`.

## 3. [x] Admin account and rules
- [x] Create the admin user (Authentication → Users → Add user, or `/admin/` → Set / forgot password).
- [x] Open `https://t-rol.com/admin/`, sign in, copy the UID shown.
- [x] Add the UID to `website/firestore.rules` and `website/storage.rules`, then publish both rules in the console.

## 4. [ ] Contact form
- [ ] Create or reuse a Formspree form.
- [ ] GitHub repo → Settings → Secrets and variables → Actions → Variables: add `VITE_FORMSPREE_ID`.
- [ ] Re-run **Deploy live** (or push a `website/` change to `main`).

## 5. [ ] Content
- [ ] Back-office → About & contact: founder name, contact email, location.
- [ ] Projects: upload a photo of the flagship arm.

## 6. [ ] Small code updates
- [x] Update the Privacy page hosting line from GitHub Pages to Firebase Hosting.
- [ ] Confirm `https://dovskyrick.github.io/t-rol/` still works as feature-branch staging.
