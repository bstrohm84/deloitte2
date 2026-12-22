# Font licensing — confirm before going live

Faces are self-hosted as captured from deloitte.com (inconsistency register R-01).

| File | Family | Foundry | Status |
|---|---|---|---|
| open-sans-light.woff, open-sans-regular.woff2, open-sans-semibold.woff, open-sans-bold.woff2 | Open Sans | Google (SIL OFL 1.1) | free to self-host |
| dcom-ede.woff | Dcom-EDE (icon font) | Deloitte (proprietary) | CONFIRM embedding licence |
| di-dcom-ede.woff | DI Dcom-EDE (icon font, insights) | Deloitte (proprietary) | CONFIRM embedding licence |
| adelle-sans-condensed-*.woff | Adelle Sans Condensed | TypeTogether | CONFIRM webfont licence |
| adelle-sans-regular.woff, adelle-sans-bold.woff | Adelle Sans | TypeTogether | CONFIRM webfont licence |
| sabon-lt-pro-regular.woff | Sabon LT Pro | Linotype / Monotype | CONFIRM webfont licence |

Remove path: delete the proprietary files and their `@font-face` rules in `styles/fonts.css`.
Text stacks then fall back to the listed system faces (Calibri / Liberation Sans for the
insights family); icon glyphs would disappear, so the icon fonts need an SVG replacement.
