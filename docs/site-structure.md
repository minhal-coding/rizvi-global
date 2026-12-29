# Parent and division websites

Rizvi Global Consulting is the full public company name. The parent site covers the company, its purpose, goals, team and concise division introductions. The parent retains its selected gold RGC emblem and company-name lockup.

The construction business is now **YAM Estimation**, replacing **RGC Construction**. The other divisions remain **RGC Tech and AI** and **RGC Healthcare Management**. `content/division-names.ts` supplies these names to the site catalog and inquiry schema. Headers and footers use distinct owner-supplied PNG identities; see `docs/brand.md`.

The construction, technology and healthcare editions are independently exported websites from shared components and typed content. Services, estimating samples, pricing guidance and engagement details belong inside the relevant division. The technology wireframe and text animation live in the technology edition; cards, navigation and buttons retain the established restrained motion throughout. Healthcare is in development under Dr. Mahin Tahir. Existing proposed team appointments remain labeled as proposed.

YAM Estimation is now this project's construction identity. Its GitHub preview remains at `/rizvi-global/construction/`; the existing yamestimation.com domain will be transferred later, outside this update. YammTech and healthcare references continue to inform content only. Cross-edition navigation uses full document loads so independently built Next.js runtime bundles do not mix. Internal edition navigation remains base-path aware, with fresh document loads for inquiry forms.

GitHub Pages uses `/rizvi-global/`, `/rizvi-global/construction/`, `/rizvi-global/technology/` and `/rizvi-global/healthcare/`. Commercial aggregate exports omit the repository prefix. Standalone editions can later be exported at the root of their own approved subdomains using the configuration in the README. No DNS, domain registration or paid hosting is activated.

Division headers, desktop menus and mobile menus stay within their own division. Page content follows the header directly, without a duplicate division-name strip. YAM Estimation is standalone and has no parent-company or cross-division navigation, including in its footer. The other division footers and the parent website retain their established navigation.

The current previews contain 44 public routes. Static checks cover every route's CSP, metadata, assets and destination links. Browser checks cover intended cross-site navigation, YAM's standalone footer, service-to-form preselection, YAM's intercepted Google Forms POSTs and other editions' disabled or local mock delivery state. Mobile checks include all edition routes, text clipping, touch targets, menu restoration, zoom, safe areas and light/reduced motion. YAM uses its published Google Form and private response sheet; other editions' email delivery remains unconfigured.
