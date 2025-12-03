# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Certificate Generator — Usage

This project is a small client-side certificate generator built with React + Vite. It lets you upload a PNG/JPG certificate template and a CSV file containing recipient names, then renders each name onto the image and lets you download individual certificates or a ZIP of all certificates.

## Quick start (development)

- Install and run the dev server:

```powershell
npm install
npm run dev
```

- Open `http://localhost:5173` (or the URL Vite prints).

## How to use the app

- Prepare a certificate template image (PNG or JPG). Leave whitespace where the name should appear.
- Prepare a CSV file with one name per line (or multiple columns; the app takes the first column).
- In the app: upload the template, upload the CSV, adjust font, size, color and X/Y position (relative), preview each certificate, then download the current certificate or all as a ZIP.

## Production build and hosting

- Create a production build with:

```powershell
npm run build
```

- Serve the `dist/` folder using any static host:
	- GitHub Pages (deploy `dist`), Netlify, Vercel, or a simple static server such as `serve` or `http-server`.

Example (local preview using `vite preview`):

```powershell
npm run preview
```

## CSV format

- The CSV parser is intentionally simple: it trims blank lines and uses the first column of each row as the recipient name.
- If your CSV has a header, remove it or ensure names start on the first data row.

## Template image recommendations

- Use a high-resolution PNG (e.g. 2000×1400 px) for good results when printing.
- Keep the area where names should be placed free of decorations.

## Notes & production considerations

- The app runs entirely in the browser; sensitive data (names) do not leave the user's machine.
- For very large batches consider running generation server-side (Node script) to avoid browser memory limits.
- The app uses `JSZip` from a CDN to prepare the ZIP file. For a locked-down environment, bundle JSZip as a dependency.

If you want, I can add an optional server-side Node script to generate certificates for very large batches.
