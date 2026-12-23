# Cerit

Put a list of names onto certificate templates and download them all. The home page (`/`) shows what Cerit does and holds the full documentation; the studio is at `/design`. Cerit runs entirely in the browser: templates and names never leave your device. The only outside requests are to Google Fonts.

## Use it

1. **Add templates.** Upload one or more PNG, JPG, WebP or SVG images, or pick a starter.
2. **Add names.** Type one per line, or import a CSV.
3. **Style the lettering.** Click the font name to search the full Google Fonts library and try each font on the certificate, then set weight, italic, ink, alignment, size and spacing. Drag the name to place it, or focus the preview and use the arrow keys (hold Shift for bigger steps).
4. **Export** by completing the sentence at the bottom, as PNG or JPG:

| To export | The sentence says |
| --- | --- |
| One certificate | Make *this name* on *this template* |
| By name | Make *this name* on *all templates* |
| By template | Make *all names* on *this template* |
| Full batch | Make *all names* on *all templates*, one folder per template |

Several images arrive as one ZIP.

Each template keeps its own lettering. **Use on every template** copies the current lettering to all of them. Long names shrink to fit.

## CSV files

Cerit uses a `Name` or `Full Name` column (also recipient, student or participant name), or joins `First Name` and `Last Name`. Without a header it uses the first column. Commas, semicolons and tabs all work.

## Limits

- A ZIP is built in memory. For thousands of large images, choose JPG or export in parts.
- Work is not saved between visits, so export before closing the tab.
- The bending glass effect needs a Chromium browser. Others show blurred glass.

## Develop

```sh
bun install
bun run dev
bun run test    # unit tests
bun run lint
bun run build   # output in dist/
bun run fonts   # refresh the Google Fonts list
```

`dist/` is a static site and can be hosted anywhere. `/design` is served from `design.html`, so pick a host that drops the `.html` (GitHub Pages and Netlify do; on Vercel, turn on `cleanUrls`).

Animations play for every visitor, even when their system asks for reduced motion. The **Pause motion** switch in the home page header turns them off, and the studio follows it. The design notes are in [docs/cerit-plan.md](docs/cerit-plan.md).
