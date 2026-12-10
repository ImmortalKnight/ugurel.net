# Oytun Uğurel — Industrial Robotics & Automation Portfolio

Personal executive portfolio, NDA-safe engineering case studies, modular Personal Workshop ("The Lab"), and print-ready ATS-friendly CV built with **React + Vite + TypeScript + Tailwind CSS**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages (with Custom Domain)

1. Push this repository to GitHub (`main` branch).
2. In your GitHub repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will automatically build and publish `dist/` on every push to `main`.
4. Once your domain transfer completes:
   - Create `public/CNAME` containing your domain (e.g. `oytunugurel.com`).
   - Point your DNS A records to GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` CNAME to `<username>.github.io`.
   - Enable **Enforce HTTPS** in GitHub Pages settings.

## Adding Personal Projects & Photos to "The Lab"

Open `src/data/labProjects.ts` and add a new entry to `LAB_PROJECTS`. To attach a real photo:
1. Drop your image into `public/lab/` (e.g. `public/lab/3d-printed-fixture.jpg`).
2. Set `image: './lab/3d-printed-fixture.jpg'` on the entry.
