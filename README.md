# Mowafaq Zain Al-Abideen Abd Al-Rahman Al-Malik — Portfolio

A bilingual (English/Arabic) React + Vite portfolio for a geologist and field operations professional based in Omdurman, Sudan.

## Included

- Responsive editorial layout with geological-inspired sandstone, basalt, and copper styling.
- English (LTR) and Arabic (RTL) content, with language preference persisted in `localStorage`.
- Light and dark themes, with theme preference persisted in `localStorage`.
- Supplied personal and landscape photographs, optimized as local WebP assets.
- Supplied English CV at `public/Mowafaq_Zain_Master_CV.pdf`.
- Image-led expertise, education, volunteer, field exposure and gallery sections.
- Four clearly labelled certificate-image placeholders in `public/images/certificates/`; replace them with authentic certificate scans before publishing.
- In-page UTF-8 CSV preview and matching download at `public/data/volunteer-experience.csv`. The supplied project archive did not contain an existing CSV, so this file is a new record assembled only from the portfolio facts and the requested 2024–2026 period; it is not represented as an edit to a prior source CSV.
- QR image generation on the deployed origin, with PNG download. The QR image is provided by QRServer and therefore requires an internet connection in the visitor browser. Localhost origins are rejected.
- Contact links using `mailto:` and `tel:`.
- SEO and Open Graph metadata, keyboard-accessible controls, and reduced-motion support.
- Vercel rewrite configuration.

## Requirements

- Node.js 20 or newer (Node.js 22 recommended)
- npm

## Local development

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## CSV record

The volunteer CSV is stored at `public/data/volunteer-experience.csv`. The page previews the bundled source CSV imported from `src/data/volunteer-experience.csv`; keep the two files identical when editing the record. The current period `2024–2026` was explicitly supplied for this portfolio update.

## QR code

On a public deployment, the QR destination is the deployed site origin. On localhost, the QR is intentionally unavailable rather than generating a development URL. The image is requested from `api.qrserver.com`; the visitor browser must be online for generation and PNG download.

## Deploy to Vercel

1. Push this project folder to a Git repository.
2. Import the repository in Vercel.
3. Select **Vite** as the framework preset (or allow Vercel to detect it).
4. Set the root directory to this project folder if it is inside a larger repository.
5. Use `npm install` as the install command and `npm run build` as the build command.
6. Set the output directory to `dist`.
7. Deploy.

`vercel.json` provides a fallback rewrite to `index.html` for client-side navigation.

## Content accuracy notes

The portfolio only uses the supplied biographical facts. The landscape photographs are presented as visual field/nature imagery; their specific locations are not asserted. No expedition dates, findings, project names, or unprovided responsibilities are claimed.

## Checks

Run the data/asset consistency tests with:

```bash
npm test
```

Run the production build with:

```bash
npm run build
```


## Final image integration

- Replaced temporary certificate artwork with the supplied cleaned certificate/training scans.
- Assigned the supplied portrait, Red Crescent, and Sabaloka images to their matching portfolio sections.
- Added automatic image sliders to the hero, about, expertise, education, field exposure, volunteering, certificates, and personal gallery sections. Sliders pause while hovered or focused and respect reduced-motion preferences.
- Corrected the full name to **موفق زين العابدين عبدالرحمن الملك** / **Mowafaq Zain Al-Abideen Abdulrahman Al-Malik** throughout the visible portfolio and static SEO metadata.
