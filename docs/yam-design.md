# YAM Estimation design system

YAM's construction edition has an independent industrial/editorial identity. The parent RGC, healthcare and technology editions retain their existing layouts and branding.

## Appearance

- Charcoal `#151713`, black `#0b0d0a`, champagne gold `#d6b66e`, ivory `#f2efe6`; accessible dark gold `#795820` on light surfaces.
- Locally served Bebas Neue display headings, navigation and action labels; Manrope body text and form fields. Both fonts use SIL OFL 1.1 with full notices in `public/fonts/licenses/`.
- Large condensed headlines, architectural rules, editorial service rows, open pricing columns and a gold closing band. Sharp corners replace generic rounded tiles.
- The owner's original black/gold PNG supplies the complete gold symbol and wordmark. CSS frames its existing artwork without changing pixels, proportions or lettering.

## Implementation

`components/YamHome.tsx` assembles the homepage from approved pricing, trades, samples and process content. `YamHeroArt.tsx` owns the drawing interaction; `YamCTA.tsx` also serves construction interior pages. `app/yam.css` provides edition-scoped styles for all YAM routes, including navigation, inquiry forms and legal pages. RGC's other editions do not receive these theme overrides.

The hero uses an authorized takeoff sample. Gold measurement paths draw in, a scan sweeps once and mouse movement produces restrained drawing tilt. React refs and requestAnimationFrame keep transient pointer values out of component state. Native Web Animations finish within three seconds and can be replayed by the visitor. Reduced-motion preferences disable entrance, drawing and pointer animations, including changes made while the page is open.

Service and starting-price links retain validated inquiry prefills. Pricing remains **Starting at $50**, **Starting at $120** and **Custom quotation**, with a scope-dependent minimum-price notice. Contact and estimate requests submit to the owner's published Google Form and linked private response sheet. YAM has no parent-company or other-division navigation. No domain or hosting transfer is performed. See [developer handoff](yam-handoff.md) for the standalone export.

`content/yam.ts` centralizes owner-supplied public business figures: over 35,000 projects completed across the U.S.; clients in the U.S., U.K., Australia and Canada; and over US$25 million in clients' combined 2026 revenue. The compact homepage track-record section identifies these as company-reported figures and labels revenue as client revenue. It does not attribute clients' revenue to YAM's work, imply offices in those markets, publish an uncertain client count, or include the unconfirmed 2025 range.

`components/motion/CountUp.tsx` animates only the project and client-revenue figures, once per page visit when each number enters view. The 1.8-second ease-out uses IntersectionObserver and requestAnimationFrame, with DOM refs rather than frame-by-frame React renders. Reserved tabular-number space prevents layout shifts. Screen readers and visitors without JavaScript receive the final approved values; reduced motion shows final values immediately and cancels an active count. The four-markets figure remains static.

## Visual review criteria

The coordinated hero, capabilities, work/process and pricing concepts define the palette, typography hierarchy, section rhythm and open layout. Review rendered desktop and mobile pages against these concrete points:

| Comparison                           | Implementation                                                                                     |
| ------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Dark first viewport and gold accents | Black navigation, charcoal hero, gold second headline and action                                   |
| Distinct condensed typography        | Bebas Neue display headings with Manrope supporting text                                           |
| Asymmetric hero and paper drawing    | Large left headline, framed takeoff on the right; vertical mobile continuation                     |
| Numbered editorial capabilities      | Three open service rows, fine rules, directional links and restrained spotlight interaction        |
| Work and process proof               | Three featured project galleries, complete portfolio navigation and the existing six-step workflow |
| Pricing and closing rhythm           | Three open price columns, clear minimum-price notice, gold quote band                              |
| Responsive continuity                | Stacked narrow layouts, stable media ratios, touch-sized controls and dark mobile navigation       |

Intentional differences from the concept illustrations preserve factual accuracy: real approved takeoff drawings replace illustrative plans; the owner's exact gold logo replaces mock-up marks; the real RGC footer link replaces illustrative group wording. No invented quantities, client metrics or project claims are introduced.

Browser validation checks locally served typography, finite drawing replay, reduced-motion cancellation, valid inquiry links, accessibility and responsive layouts. Existing full-site and mobile suites cover the remaining editions as well.
