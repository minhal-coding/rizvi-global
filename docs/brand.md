# RGC brand integration

## Division identities

The owner supplied three distinct white-background division logos: Photo 1 for RGC Healthcare Management, Photo 2 for RGC Construction, and Photo 3 for RGC Tech and AI. `content/division-branding.ts` maps each edition to its artwork, compact mark and browser/Apple icons. The parent company keeps its selected gold emblem.

Full-artwork WebPs retain every visible symbol and line of lettering, with only empty outer margins trimmed. Compact marks are deterministic crops of the original shield, construction buildings/RGC, and technology globe/RGC respectively, fitted proportionally onto white square canvases. These are technical crops and encodings, without generated replacement artwork, recoloring or distortion. White presentation surfaces preserve contrast against the existing navy navigation/footer.

Headers and mobile menus pair the relevant compact mark with readable native division text. Division footers show the complete supplied logo. Parent division cards use the matching marks. Each edition also exports its own 32px/192px browser icons and 180px Apple icon; all paths retain the edition/repository base path. Logo mapping is verified in the browser suite alongside existing responsive, accessibility and navigation checks.

The owner selected their navy-and-gold **RGC Global Consulting Emblem** after providing five logo options. This selection supersedes the initial suggestion to use the white horizontal option. The existing navy website remains the visual system; the new gold mark replaces the temporary text-only identity.

## Assets and composition

- `public/images/brand/rgc-consulting-emblem.webp`: complete owner-supplied artwork, resized to 1200 × 800 without a content edit. Presented at up to 960px wide on the About page.
- `public/images/brand/rgc-mark.webp`: 360 × 240 transparent compact mark derived with built-in Image Gen from the selected artwork. It retains the gold globe, serif RGC letters and sweeping stroke. It is an extraction-based adaptation rather than a deterministic crop.
- `public/images/brand/rgc-icon-32.png`, `rgc-icon-192.png`, and `rgc-apple-icon.png`: 32px, 192px and 180px browser/Apple encodings of the compact mark on navy.
- `components/BrandLogo.tsx`: one shared lockup for the header, mobile menu and footer. A native serif company name and gold “Consulting” descriptor preserve legibility without shrinking the complete emblem's service labels into navigation.

All images are local, have explicit dimensions and contain no EXIF metadata. The logo is static. Navigation hover, focus, keyboard behavior and reduced-motion preferences retain the existing implementation. Desktop navigation switches to the existing mobile menu below 1180px to leave sufficient room for the lockup. All paths pass through `asset()` for repository and commercial hosting.

Only the public-brand approval changes. Service-launch, healthcare, legal, readiness and inquiry-delivery settings are separate. The artwork does not change the technology catalog or the developing status of healthcare services.

## Built-in Image Gen prompt

Edit target: the supplied RGC Global Consulting Emblem. Prepare one compact transparent-background brand asset for its existing website navigation and favicon. Isolate ONLY the existing upper gold globe plus the large gold serif letters RGC and their single sweeping gold stroke. Remove the entire dark navy textured background and remove all lower company-name text, horizontal dividers, three service icons, service labels and bottom tagline. Preserve the exact supplied upper globe, continents, meridians, outer gold arc, RGC letter shapes, proportions, relative positions, sweeping stroke and subtle metallic-gold shading as faithfully as possible. No new lettering, no extra ring, no redesign, no new elements. The selected mark must be fully visible, centered, on a genuinely transparent alpha background, with a small even clear margin, tightly framed in a landscape canvas around 3:2 aspect. Crisp clean edges, no dark matte and no checkerboard pixels. This is production asset preparation from the owner-chosen artwork, not an alternative logo proposal.

The built-in tool was called with `transparent_background: true` and the selected emblem as the edit target. Generated alpha is preserved in the WebP. The original full artwork and generated source remain outside the repository; only optimized site assets are committed.

## Verification

The supplied full emblem, navy-composited compact-mark preview and latest 1440px/375px browser screenshots were inspected with `view_image`. The in-app browser also verified the local header at 1280px, the open mobile menu and About-page artwork at 375px, and the footer/header at 320px. The viewport override was reset after inspection. Automated Playwright screenshots supplement that direct in-app browser review.

Five fidelity checks passed: the navy/gold palette matches the selected artwork; the globe/RGC/sweeping-stroke motif remains recognizable; the serif company name and gold descriptor remain legible; the lockup has clear space beside navigation and does not overflow narrow screens; and the complete artwork retains its original composition and text on About. Existing hero copy, navigation labels, service copy and calls to action are unchanged. The intentional adaptation is the transparent compact mark with native company-name text instead of shrinking the complete service-emblem artwork into the header. No unresolved visual mismatches were found for this integration.

Local release checks passed: formatting, lint, types, 18 unit tests, the Pages production build, 14 exported routes with 952 base-aware references, and browser checks at 375/768/1024/1440px with 29 accessibility audits. The mobile menu-to-About path was verified manually; automated checks also covered keyboard menu behavior, service inquiry links, forms, disabled delivery, CSP and reduced motion. GitHub Actions separately verifies the Pages and commercial targets before deployment.
