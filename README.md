# Travel Hero Section Sample (Next.js + MUI)

This project recreates a responsive travel hero section from the provided design assets in the `Images` folder.

## Stack

- Next.js (App Router) + TypeScript
- Material UI (MUI) + Emotion
- Modern ES6+ modules and React 19

## Local development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start dev server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000`.

## Quality scripts

- Lint: `npm run lint`
- Type check: `npm run typecheck`
- Production build: `npm run build`

## Netlify deployment

1. Push the repository to GitHub.
2. In Netlify, create a **New site from Git** and select this repo.
3. Build command: `npm run build`
4. Netlify detects Next.js and uses its runtime for deployment.
5. Optional config is in `netlify.toml` (Node 20 is pinned).

## Notes about mockup fidelity

- The hero now uses source assets directly: `logo.svg`, `traveler.png`, and `decore.png`.
- Primary source files live in `Images/` and are copied to `public/images/` for runtime delivery.
- The implementation aims for pixel-close desktop fidelity with responsive adaptation for tablet and mobile.

## Design assets map

- `Images/logo.svg` -> `public/images/logo.svg`
- `Images/TravelerImage.png` -> `public/images/traveler.png`
- `Images/Decore.png` -> `public/images/decore.png`
- `Images/Developer Test Hero.pdf` and `Images/Developer Test/Developer Test Hero.jpg` are reference files for visual validation.
