# Design and verification record

The latest parent/division structure is documented in [site-structure.md](site-structure.md). The owner-directed service-card layout and portrait extension are documented in [service-cards.md](service-cards.md), superseding the earlier open-list service treatment below.

## Enterprise consulting direction

The owner requested the professional presence of a major consulting company and supplied React animation examples. The [TCS homepage](https://www.tcs.com/) informed the dark navigation, broad disclosures, photographic opening and open editorial rhythm. Rizvi Global Consulting retains its own identity, content and imagery. No TCS branding, video, client claims or assets are used.

Four coordinated Image Gen references were prepared before implementation: opening/expertise, technology/industries/principles, approach/leadership/footer, and contact/navigation detail. Native opening-reference dimensions are 1036 × 1518px. Concept originals and review captures stay outside the source repository. Production imagery lives in `public/images/`; provenance is in [ASSETS.md](../ASSETS.md).

## Design system

- Pure-white main surfaces, navy `#0D1723`, ink `#101820`, slate `#526477`, light gray `#F4F5F6`, calm blue actions and hairline rules. The middle/bottom concepts establish the shared restrained blue rather than the brighter opening mockup action.
- Self-hosted Geist, lighter 420-weight main headings, compact controls, pill actions and rectangular form fields.
- Full-width conceptual waterfront architecture with a deliberate left scrim for readable white text. Three open photographic expertise columns, dark technology band, industry rows, four principles, a numbered process rail, initial-based leadership and a four-column footer.
- Broad desktop expertise/company disclosures, a modal mobile menu, visible keyboard focus and Escape/focus restoration. Navigation switches before links crowd.
- Existing approved service copy, indicative prices, source takeoff samples, healthcare development status and confirmed leadership titles remain authoritative. The source brief and private background material are excluded.

## Supplied animation adaptations

| Supplied pattern         | Production treatment                                                                                                                                                  |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spotlight/glowing border | Thin local pointer-following border on service photographs and technology capabilities; frame-batched updates, no global pointer handler or touch-scroll interception |
| Shiny button             | A single short sheen on hover/focus, not a continually flashing control                                                                                               |
| Limelight navigation     | Shared understated moving navigation indicator, with semantic links and disclosure buttons                                                                            |
| GLSL hills               | Lazy-loaded local Three.js wireframe terrain, capped pixel ratio and render rate, SVG fallback, offscreen/background render suppression and GPU cleanup               |
| Sparkles                 | Eighteen subdued decorative points in the technology background; no particle framework or fake customer logos                                                         |
| Text scramble            | One brief hover effect on the technology eyebrow, with stable screen-reader text; main headings remain legible                                                        |
| Scroll/reveal            | Short one-time heading transitions below the initial viewport; server-rendered content starts visible and reduced-motion preferences keep it visible                  |
| Four-column footer       | Real expertise/company/contact/legal routes, with no placeholder social accounts                                                                                      |

The background has a visible pause/play control. Reduced-motion preferences disable animated terrain loading, text scrambling, reveals, sheen and image motion. No remote Spline scene, demo authentication, subscription pricing, cartoon decorations, fabricated testimonials or client logos are introduced. Supplied code was treated as a visual reference, not executed wholesale.

## Fidelity ledger

| Comparison point       | Implementation and review criterion                                                                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opening composition    | Dark header, full-width city, white left headline and two actions; no extra hero badge or metrics. The standalone generated architecture preserves a clear left area and right-focused buildings. |
| Typography and spacing | Light large headings, stable readable body text, deliberate nav/form typography and shared gutters. Heading wrapping adapts to available width.                                                   |
| Expertise              | Three equal photographs above open service descriptions and links; healthcare status is explicit. Standalone images replace concept-only imagery.                                                 |
| Middle rhythm          | Navy technology feature with a fine blue terrain, then white industry rows and light-gray principles; no enclosing card grid.                                                                     |
| Bottom rhythm          | Six-step rail, three initial-based profiles, navy call to action and four-column footer.                                                                                                          |
| Forms                  | Split introduction/form on desktop, stacked on mobile; native fields, consent, error announcements and honest unavailable delivery.                                                               |
| Responsive             | Current IAB viewport, reference-native opening size and 375/768/1024/1440px. Photos, process and footer stack without overflow; mobile navigation replaces crowded desktop controls.              |
| Motion                 | Pointer effects remain subtle; background is pausable, reduced motion is respected, and static content/fallback remains usable.                                                                   |

Browser review begins in the built-in browser. Repeatable Playwright checks then cover all 27 parent and division routes at four widths, axe WCAG A/AA rules at desktop and mobile widths, the open mega menu, mobile focus/Escape, FAQ, form errors, unavailable delivery, commercial mock success/failure and branded 404. Additional checks cover motion controls, reduced motion, same-origin asset requests and CSP rejection of unknown inline scripts. Installed Edge is used for Windows automation because the downloaded headless executable could not launch in this environment; hosted CI uses Chromium.

Final concepts and current browser screenshots are compared with `view_image`, including a native-size opening capture and section captures. Functional test results do not replace this visual review. The Actions run records actual build/deployment results; this record does not claim an accessibility, performance or security certification.

## Mobile and motion refinements

The current mobile refinements follow [WebKit's safe-area guidance](https://webkit.org/blog/7929/designing-websites-for-iphone-x/), [Apple's touch-control guidance](https://developer.apple.com/design/human-interface-guidelines/buttons), and the installed [Vercel React performance skill](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices). `app/mobile.css` keeps content within screen insets, scales the opening to a stable small viewport, wraps enlarged text and provides 44px primary controls. Content scroll margins keep focused fields clear of the sticky header without moving the page when its menu receives focus. The menu preserves the background position and scrolls independently in landscape.

The supplied animation themes remain: spotlight borders, CTA sheen, limelight navigation, wireframe hills and one-time reveals. Reveals now use the Web Animations API inside their React component, animate only opacity/transform, cap phone staggering and stay visible when animation cannot run. Touch devices use the light SVG wireframe instead of a WebGL renderer; motion stops out of view and respects pause/reduced-motion settings. The optional text scramble is mouse-only. Browser/Apple icons and the complete owner-selected emblem retain their aspect ratios.

The added mobile suite checks 112 route/viewport combinations in WebKit on CI, plus touch navigation, menu restoration, focused inputs in a short viewport, 200% content text and simulated safe-area insets. Physical iPhone hardware and native Safari browser controls are outside automated emulation; these checks do not represent Apple certification.

## Owner-directed service expansion

The owner subsequently specified My Health Craft as the reference for Mahin’s clinic management responsibilities and authorized reuse of their YammTech service catalog for Technology & IT. These updates expand the copy within the existing open editorial sections and lists. The healthcare division stays visibly in development, with planned clinic management, care program and practice technology areas. Technology now covers all five YammTech service families, enterprise support and a website audit inquiry. Homepage summaries, navigation, leadership and inquiry categories follow that direction. The hero copy, palette, imagery, motion and page structure remain consistent with the enterprise design. See [ASSETS.md](../ASSETS.md) for source scope and authorization.
