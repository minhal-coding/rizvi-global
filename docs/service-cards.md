# Animated service cards and leadership portraits

This owner-requested update supersedes the earlier open-list treatment of service catalogs. Existing service descriptions, prices, page headings and the healthcare development status remain authoritative.

Two preview-only Image Gen references were created before implementation: `exec-81b46e41-6970-450e-8f2f-157e4570828f.png` (technology opening, four-card marketing grid and five-card software grid) and `exec-1831e1a3-9b4d-4843-8afb-f0ada5d25690.png` (eight-card clinic grid and three pricing cards). Originals remain outside Git in the local generated-image directory. The built-in tool prompts specified the existing navy/white/blue system, 16px corners, thin borders, native line icons, a single dark anchor card, compact indices, readable descriptions and real inquiry actions. These references are not raster UI shipped to visitors.

## Shared components

`ServiceCards` renders semantic lists/articles across construction services, trades, pricing, clinic management, care programs, practice technology and all IT categories. `DivisionCards` shares the framed photographic entries between the homepage and service overview. `ServiceIcon` provides local SVGs. Pointer effects use the supplied spotlight pattern through `GlowFrame`; `Reveal` supports capped stagger delays. No animation dependency or remote scene is added.

Every card has a real inquiry or quotation link. Only known public service titles can prefill the message; unknown query values are ignored. The form schema and delivery safeguards remain unchanged. Leadership photos use the owner’s supplied images, with the stated mapping, optimized to WebP without EXIF data. Their composition and facial appearance are preserved.

Browser testing caught intermittently empty inquiry content during client navigation to prefetched form routes. Inquiry and quotation actions use native anchors with the configured base path and trailing slash so each form loads a fresh static document with its query. `SiteLink` applies that rule to the header, footer and shared actions; other navigation retains Next.js links. The full card-to-form checks cover all three divisions and repeated form navigation.

## Fidelity ledger

| Comparison         | Reference and implementation                                                                                                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Container          | Pale `#F7F9FC` cards, `#CFDAE7` borders, 16px corners, 24px gaps and 30px desktop padding. One navy anchor appears in each division’s first grid.                                                                 |
| Grid               | Four items form two equal columns; five form three plus two; eight form three plus three plus two. Seven construction services form three plus two plus two. Tablet uses two columns; mobile uses one.            |
| Typography         | Existing Geist and light section headings; cards use 25px medium headings, 16px descriptions and 15px actions. Existing approved copy takes precedence where the reference shortened it.                          |
| Icons              | Consistent 34px SVG line icons and two-digit indices follow the references. Decorative graphics are hidden from assistive technology; service names remain text.                                                  |
| Color              | Navy/white anchor, pale blue surfaces and restrained blue actions match the coordinated references. Existing page labels and hero copy are retained.                                                              |
| Motion             | Scoped pointer-following border, four-pixel hover lift, three-pixel arrow movement and brief staggered entry. Reduced motion disables these movements; content starts visible before enhancement.                 |
| Interaction        | Service names prefill the real inquiry form, pricing retains existing amounts and uses quotation actions, and keyboard focus stays visible.                                                                       |
| Responsive         | Current IAB viewport, 375/768/1024/1440px checks and a 960 × 1640px native-reference capture. Browser navigation and columns adapt for readability instead of shrinking to the reference’s scaled desktop chrome. |
| Portrait extension | The owner supplied portraits after card implementation began. Original image 1 maps to the COO, image 2 to Dr. Mahin Tahir and image 3 to Minhal Rizvi. Portraits appear on the homepage and leadership page.     |

Browser review starts in IAB. Repeatable Edge/Chromium checks capture each division, pricing, leadership and the homepage, test card-to-form prefills and unknown-query rejection, and retain existing accessibility, form, motion and CSP checks. `view_image` compares both concepts with current renders for copy, layout, typography, palette, icon treatment, spacing and responsiveness. Hosted CI tests both Pages and commercial builds. Actual results are reported with the final deployment.
