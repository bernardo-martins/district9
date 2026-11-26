# District9 Website

A responsive company website for District9, a Vienna- and Lisbon-based technology studio building practical AI, automation, IoT, and emerging technology systems.

## Tech stack

- React 18
- Vite 5
- Lucide React icons
- Custom responsive CSS and canvas animation
- npm (`package-lock.json`)

The website is a static React application available in English, German, and Portuguese, with the selected language saved in the browser. The main portfolio uses section hashes such as `#services`; the insurance, education, robotics R&D, and quantitative finance case studies are available at `/insurance`, `/education`, `/robotics`, and `/quant`. These project pages are selected from the current path and do not require a client-side routing package.

## Local installation

Install Node.js 20 or later, clone the repository, and install the locked dependencies:

```bash
npm ci
```

## Development

```bash
npm run dev
```

Open `http://localhost:5173`.

## Production build

```bash
npm run build
```

The production output is written to `dist/`. To inspect it locally:

```bash
npm run preview
```

The Vite configuration derives the GitHub Pages base path from the repository name:

- `<username>.github.io` builds with `/`.
- Any other repository builds with `/<repository-name>/`.

In GitHub Actions, the name comes from `GITHUB_REPOSITORY`. Outside Actions, it falls back to the local Git worktree directory name.

## Deploying to GitHub Pages

The workflow at `.github/workflows/deploy.yml` builds and deploys `dist/` whenever code is pushed to `main`. It can also be started manually from the Actions tab.

1. Create or choose the GitHub repository. Do not commit secrets; this site does not require any build-time secrets.
2. Push this project to the repository's `main` branch.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to complete, or run it manually with **Run workflow**.

The expected URL is:

- User or organization site: `https://<username>.github.io/`
- Project site: `https://<username>.github.io/<repository-name>/`

The build includes `.nojekyll`. It also emits `404.html` from the application entry document so GitHub Pages can load the application and its repository-relative assets when a nested URL such as `/insurance`, `/education`, `/robotics`, or `/quant` is opened or refreshed. Main-page navigation uses hashes, and project case studies use paths handled by the application.

## Optional custom domain

1. Add the domain in **Settings → Pages → Custom domain** and follow GitHub's displayed DNS instructions.
2. Configure the required DNS records with the domain provider.
3. After DNS validation succeeds, enable **Enforce HTTPS**.
4. If the generated `CNAME` file is committed to the repository, place it in `public/CNAME` so Vite copies it into every build. Do not add a `CNAME` until the domain has been chosen.

## External services and limitations

- The meeting section embeds the Calendly booking page. Booking availability and scheduling depend on Calendly and browser network access.
- Google Fonts are loaded over the network. The design falls back to Arial and other system sans-serif fonts when they are unavailable.
