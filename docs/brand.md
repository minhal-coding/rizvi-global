# RGC brand integration

All published company and division logo assets are PNG. Photographs remain separately optimized as WebP.

## YAM Estimation rebrand

The owner replaced RGC Construction with YAM Estimation and explicitly chose the existing gold YAM identity. The supplied `Untitled design (1).png` and `Untitled design.png` are the approved white and black artwork. The matching existing YAM project assets provide the previously cropped light wordmark and transparent gold monogram. No replacement symbol or regenerated logo is used.

`public/images/brand/yam-estimation-logo.png` retains the existing cropped light artwork. Header, mobile navigation and footer frame the complete gold symbol and wordmark from the owner's original black/gold `yam-estimation-logo-on-dark.png` on black. CSS excludes the source composition's empty margins and decorative corners without editing its pixels or stretching the logo. The original transparent monogram supplies the parent division cards and size-specific browser and Apple icons. RGC's parent, technology, healthcare and portrait assets remain unchanged. The retired `rgc-construction-*` files are retained as historical assets but are no longer referenced by the active brand mapping.

YAM has an independent industrial/editorial visual system: charcoal, champagne gold and ivory, with locally served Bebas Neue headings and Manrope body text. `app/yam.css` scopes shared overrides to the construction edition. See [YAM design system](yam-design.md) for components, motion and maintenance.

## Parent identity

The owner selected the navy-and-gold **RGC Global Consulting Emblem**. The company retains that identity and its existing corporate palette.

- `public/images/brand/rgc-mark.png`: the existing transparent gold globe/RGC navigation mark, encoded as PNG at 360 × 240. The original mark was isolated with built-in Image Gen from the selected emblem; this update preserves that established mark.
- `rgc-consulting-emblem.png`: the complete original owner-supplied artwork, resized to 1200 × 800 and displayed on About. Its navy textured background is part of that supplied composition.
- `rgc-icon-32.png`, `rgc-icon-192.png`, `rgc-apple-icon.png`: existing browser and Apple icons.

Native company-name text beside the compact gold mark stays readable at mobile sizes. No parent-company navigation is added to division headers.

## Division identities

The owner's supplied Photo 1 is RGC Healthcare Management; Photo 2 is RGC Construction; Photo 3 is RGC Tech and AI. `content/division-branding.ts` maps each edition to its own artwork and browser/Apple icons.

Each division has four PNG assets under `public/images/brand/rgc-{edition}-*`:

| Suffix             | Use                                                         |
| ------------------ | ----------------------------------------------------------- |
| `logo.png`         | Complete supplied identity for a light surface              |
| `logo-on-dark.png` | Complete identity with light lettering for the navy footer  |
| `mark.png`         | Compact colour mark for the parent company's division cards |
| `mark-on-dark.png` | Compact mark for the division's navy header and mobile menu |

The final division PNGs use the original supplied raster artwork. Empty paper backgrounds and letter counters have alpha transparency; enclosed highlights in the supplied symbols are retained. The dark variants use light lettering with the existing gold, teal or blue accents. Typography, wording and symbol geometry follow the originals. Navigation marks are proportional crops fitted into transparent 320 × 320 canvases; full artwork keeps its natural aspect ratio. No portraits, faces or flags are changed.

Background-extraction previews were also evaluated with built-in Image Gen. The construction previews introduced unwanted glow, so they were discarded. The production PNG separations preserve the original lettering and use no generated replacement division artwork.

Headers and mobile menus pair the relevant transparent mark with readable native division text. Footers display the full matching transparent logo directly on navy, without a white tile, frame or shadow. Parent division cards use each division's colour mark. Each edition retains its 32px/192px browser icons and 180px Apple icon.

## Rendering and verification

`components/BrandLogo.tsx` supplies the shared header, mobile-menu and footer identities. `app/division-brand.css` controls consistent dimensions and clear space. All images have explicit dimensions, proportional fitting and local repository-aware paths through `asset()`. Header logos load eagerly; full footer artwork loads lazily. All published PNGs omit EXIF metadata.

Light/navy asset proofs are compared against the supplied originals. The browser suite verifies the matching header/footer PNG and Apple icon for every division at desktop and mobile sizes, alongside existing navigation, accessibility, page-link and responsive checks. The mobile suite includes narrow screens, landscape, text enlargement and safe-area behavior. Generated previews, source attachments and review screenshots remain outside the repository.
