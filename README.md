# Cerit

Put a list of names onto certificate templates and download them all. Cerit runs entirely in the browser: templates and names never leave your device. The only outside requests are to Google Fonts.

## Use it

1. **Add templates.** Upload one or more PNG, JPG, WebP or SVG images, or pick a starter.
2. **Add names.** Type one per line, or import a CSV.
3. **Style the lettering.** Search the full Google Fonts library, then set weight, italic, color, alignment, size and spacing. Drag the name to place it, or focus the preview and use the arrow keys (hold Shift for bigger steps).
4. **Export** as PNG or JPG:

| Mode | Makes |
| --- | --- |
| By name | The name in the preview, on every template |
| By template | Every name, on the selected template |
| Full batch | Every name on every template, one folder per template |

Several images arrive as one ZIP. **Download this one** saves only the certificate in the preview.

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

`dist/` is a static site and can be hosted anywhere. The design notes are in [docs/cerit-plan.md](docs/cerit-plan.md).
