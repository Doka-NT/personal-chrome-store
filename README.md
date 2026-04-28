# Personal Chrome Store

A static public catalog for personal Chrome extensions. The storefront is designed for GitHub Pages, while each extension can live in its own repository.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production build uses the `/personal-chrome-store/` base path and creates `dist/404.html` for GitHub Pages SPA routing.

## Deploy

1. Push the repository to GitHub.
2. Enable GitHub Pages with GitHub Actions as the source.
3. Push to `main` or run the `Deploy GitHub Pages` workflow manually.

## Add an Extension

See [docs/ADDING_EXTENSION.md](docs/ADDING_EXTENSION.md) for the full checklist, required fields, asset paths, and validation steps.

## Notes

- The current catalog uses demo cards so the visual system is testable before real extension repositories are added.
- UI languages are `ru`, `en`, and `zh-CN`; extension text falls back to Russian when a translation is missing.
