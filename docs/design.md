# Design and verification record

The implementation uses a coordinated set of four Image Gen references: homepage opening/expertise, middle sections, approach/team/footer, and contact form. Concepts were generated before UI implementation. The architecture asset was generated separately. References are kept locally outside the source repository; production assets are in `public/images/`.

## Design system

- White `#FFFFFF`, navy `#10243A`, ink `#101827`, slate `#526477`, teal `#087F83`, off-white `#F5F6F4` and hairline dividers.
- Self-hosted Geist, 400–720 weights. Responsive headline scale, deliberate control typography, limited button rounding and open editorial layouts.
- Code-native wordmark, headings, forms and navigation. One un-tinted conceptual architectural hero; no text baked into UI screenshots.
- Shared section headings, editorial lists, numbered service rows, audience rows, process rail, initial-based profiles and navy CTA/footer.
- Desktop services disclosure and mobile modal navigation. Native FAQ disclosures; form validation, availability, submitting, provider failure and success states.
- Home section order: hero, expertise, technology, audience, principles, approach, leadership, final CTA, footer.

## Intentional extensions

The owner later authorized reuse of the existing construction-company website. The construction page extends the same border/list system with trade coverage, indicative pricing, typical turnaround and an approved sample-image gallery. Sample captions describe the actual takeoffs rather than copy mismatched source project-category captions. No reference client logos, rating statistics or accuracy claims were needed.

The header becomes a mobile menu before its links would crowd. At smaller widths, the hero image follows the text; process steps wrap and editorial columns stack. A compact desktop hero preserves the four-line heading and split composition while showing the beginning of expertise on a normal laptop viewport. The form adds explicit required-field guidance, inline errors and a sensitive-information notice to the concept.

## Fidelity ledger

| Comparison point     | Reference and implementation decision                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Above-the-fold copy  | Homepage headline, body, navigation and two CTA labels follow the opening reference; no additional hero eyebrow, metric, trust badge or caption |
| Layout and hierarchy | Split architectural hero and large left-aligned heading; two equal open expertise panels and a vertical divider                                 |
| Palette              | Pure-white main background, navy bands, teal actions and specified off-white principles section; no image wash or gradient added                |
| Typography           | Geist with deliberate heading/control sizes; compact header and buttons retain the reference hierarchy                                          |
| Section rhythm       | Open rows, four-column principles, six-step rail and three initial-based profiles follow the coordinated middle/bottom references               |
| Asset treatment      | Separately generated architecture, object-fit crop, no overlay; approved source sample images preserve their content and proportions            |
| Form                 | Split introduction/form, rectangular controls, clear consent, privacy link and honest unavailable state                                         |
| Responsive behavior  | Required 375/768/1024/1440 widths; columns adapt, touch menu replaces crowded links, no horizontal overflow accepted                            |

Browser review starts in the built-in browser. Repeatable Playwright checks capture the static production render, test all fourteen routes at four widths and run axe WCAG A/AA rules on every page at desktop and mobile widths. Local Windows automation uses installed Edge because the downloaded headless executable could not launch in this environment. Final concept/render images are inspected locally with `view_image`. Functional checks cover menu focus/Escape, FAQ disclosure, form errors, the disabled delivery state, local mock success and branded 404.

The exact executed test results and hosted CI/deployment status are reported in the delivery message and Actions run. This document describes verification criteria, not an unsupported accessibility or performance certification.
