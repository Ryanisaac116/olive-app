# Olive landing page (React + Vite)

This is a React single-page marketing/landing page built with Vite.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deploy

You can deploy `dist/` to any static host.

- **Netlify**: build command `npm run build`, publish directory `dist`
- **Vercel**: framework preset "Vite", build command `npm run build`, output directory `dist`
- **GitHub Pages / any static server**: upload the contents of `dist/`
