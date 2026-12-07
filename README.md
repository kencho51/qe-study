# QE Study Desk

Personal study aid for CityU Qualifying Examination prep (CS5222 + CS5489). Original teaching scaffolds and practice only. Not an official CityU site.

## Public URL (after you create the GitHub repo)

Assumed project Pages URL:

`https://kencho51.github.io/qe-study/`

If the repository name is different, set `VITE_REPO_NAME` in the GitHub Actions workflow (and locally) to that name, then rebuild.

### First-time GitHub setup (you create the empty public repo)

1. Create an empty **public** repository named `qe-study` under `kencho51` (or another name; then change `VITE_REPO_NAME`).
2. Push **this app folder as the repository root** (the folder that contains `package.json`, `src/`, `.github/`). Do not push CityU PDFs, PowerPoints, Kurose solutions, or the sibling `sources/` folder.
3. In the repo: **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `VITE_AUTH_HASH`
   - Value: the SHA-256 hex from the hash script (below)
4. **Settings → Pages → Build and deployment → Source: GitHub Actions**
5. Push to `main` (or run the **Deploy GitHub Pages** workflow). Open the Pages URL and sign in with your password.

## Login gate (simple, not real privacy)

The login screen checks a SHA-256 hash of the password against the build-time value `VITE_AUTH_HASH`. A successful login is remembered in `localStorage` until you log out.

This is only a calm gate for casual visitors. Anyone can still download the built JavaScript and study content. Do not put secrets, past papers, or solution manuals in this repo.

### Create the hash (do not commit the password)

```bash
QE_STUDY_LOGIN_PASSWORD='choose-a-password' npm run hash-password
```

Copy the printed hex into the GitHub Actions secret `VITE_AUTH_HASH`. Optionally put the same hex in a local `.env.local` as `VITE_AUTH_HASH=...` for production-like local builds.

### Local development

```bash
npm install
npm run dev
```

If `VITE_AUTH_HASH` is not set:

- Prefer: create `.env.local` with `VITE_AUTH_DEV_BYPASS=1` for local `npm run dev` only. This bypass is disabled in production builds (`import.meta.env.DEV` is false).
- Or set `VITE_AUTH_HASH` in `.env.local` to the same hash you use on Pages.

Without a hash and without the dev bypass, the app shows a clear “not configured” message instead of opening wide.

```bash
npm run build
npm run preview
```

## What must never be published

- Past papers / 往年 QE PDFs
- Textbooks
- Kurose Computer Networking solutions PDF
- Any CityU SharePoint dumps under `sources/`

This repository should contain only the Vite app source and the Pages workflow.
