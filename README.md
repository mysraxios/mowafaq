# Mowafaq Zain Al-Abideen portfolio

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Vite writes the deployable site to `dist/`. The CV is served from `public/`; the supplied photographs are bundled from `assest/`.

## Deploy to Vercel

Import the project in Vercel or run `npx vercel --prod` from the project directory. The Vercel configuration uses `npm install`, `npm run build`, and `dist` as the output directory. This is a single-page site with in-page navigation, so no additional route rewrites are needed.
