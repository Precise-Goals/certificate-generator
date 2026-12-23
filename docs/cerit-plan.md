# Cerit: redesign and commit plan

Cerit puts a list of names onto certificate images, in the browser. Nothing is uploaded.

## Design

- **Split-pane studio.** Templates and names on the left, preview in the middle, lettering on the right, export below the preview. No tabs and no hero to scroll past.
- **Monochrome, with dark purple only in the blurred light behind the glass.** The primary button is solid white.
- **Real glass.** An SVG displacement filter bends an engraved guilloche pattern behind each panel, with grain and a brighter rim. Browsers other than Chromium get plain blur; reduced transparency gets nearly solid panels with a clear rim.
- **Each template owns its lettering**, stored relative to its width so it copies cleanly to another template.
- **Three exports:** one name on every template, every name on one template, or everything.

## Bugs being fixed

| Bug | Cause |
| --- | --- |
| Certificates missing from the ZIP | Repeated names overwrote each other |
| Non-Latin names saved as `____.png` | Filename cleanup kept ASCII only |
| "Doe, Jane" printed as "Doe" | Lines were split on every comma |
| CSV header printed as a recipient | No header detection |
| Export in the wrong font | ZIP export never waited for the font |
| Preview flicked back to old text | A slow font load redrew stale settings |
| Long names cut off | No fitting |
| "Download All" did nothing | JSZip came from a CDN, failure was silent |
| Button stuck on "Generating..." | No error handling |
| Same file could not be picked twice | File input was never reset |
| Position could not be set before adding names | Preview drew no placeholder |

## The 25 commits

1. feat: add hero, footer and typed-in names (existing work)
2. docs: plan the Cerit redesign
3. build: bundle JSZip and drop the unused router
4. feat: read names from real-world CSV files
5. feat: give every certificate its own filename
6. feat: add the Google Fonts catalogue
7. feat: load fonts on demand
8. feat: share one renderer between preview and export
9. feat: plan exports by name, template or batch
10. feat: export images and ZIPs with progress and cancel
11. feat: draw guilloche line art
12. feat: add three starter templates
13. feat: add the template library panel
14. feat: add the names panel
15. feat: add the searchable font picker
16. feat: add the lettering controls
17. feat: add the preview stage with drag and arrow keys
18. feat: add the export panel
19. feat: add the engraved backdrop and glass filters
20. feat: replace the tabbed app with the Cerit studio
21. style: add the liquid glass material
22. style: lay the studio out from phone to desktop
23. feat: honour reduced motion and transparency
24. chore: rename the project to Cerit
25. docs: rewrite the README for Cerit

## Round two: home page and new controls

A design critic reviewed each version. Its main findings shaped this round.

- **One container level.** Panels are glass; inside them only hairlines and space separate things. The first version nested boxes three deep.
- **Controls look like the job.** Names sit on a ruled ledger, sliders are engraved scales, the font is its own headline, and export is a sentence. Underneath they are still a textarea, range inputs and select menus, so keyboards and pasting work.
- **Scroll is locked in the studio** on desktop, and the home page pins its 3D film and typeface section while they play.
- **The home page film** prints its certificates with the same renderer the studio exports with.
- **Libraries:** three (3D film), gsap (scroll scenes and reveals), lenis (smooth scroll), radix-ui (menus and toggles).
