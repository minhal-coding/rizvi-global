# Rizvi Global Consulting

A parent-company website and three independently built division websites, with 44 public routes, built with Next.js App Router, React and strict TypeScript. The parent introduces the company, purpose, goals and team. Detailed services live in the construction, technology and healthcare sites. Healthcare remains visibly in development.

- **Repository:** [minhal-coding/rizvi-global](https://github.com/minhal-coding/rizvi-global)
- **Development preview:** [GitHub Pages](https://minhal-coding.github.io/rizvi-global/)
- **YAM preview:** [YAM Estimation](https://minhal-coding.github.io/rizvi-global/construction/)
- **YAM commercial target:** standalone static export with Google Forms inquiry delivery. Other editions support the optional server-side inquiry adapter.

The Pages site is a noindexed development preview. YAM's Contact and Request an Estimate forms submit to the owner's published Google Form and linked private response sheet. Google displays the actual submission confirmation. The other editions' email delivery remains unconfigured. No paid service, commercial host or domain is activated by this repository.

## Requirements and setup

Use Node.js **24 LTS** and npm. Dependencies are locked in `package-lock.json`.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The development server renders the selected edition. YAM submits real Google Forms responses; use clearly labeled test data when testing manually. Other editions' email delivery is disabled by default. Stop development before creating a production build because both use `.next`.

For local configuration, copy `.env.example` to `.env.local` for Next.js development/builds. The standalone Node server reads `.env`. Keep both untracked. Values prefixed `NEXT_PUBLIC_` are public and embedded at **build time**; changing them requires rebuilding. Server credentials must never use that prefix.

## Commands

| Command                | Purpose                                                                         |
| ---------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`          | Local Next.js development server                                                |
| `npm run check`        | ESLint, strict TypeScript and server/validation tests                           |
| `npm run build`        | Build all four websites into `out/` for one commercial host                     |
| `npm run build:site`   | Export one selected edition for its own domain/subdomain                        |
| `npm run build:pages`  | Build all four at `/rizvi-global`; noindex on; YAM Google Forms enabled         |
| `npm run build:yam`    | Export only standalone YAM at the domain root for static hosting                |
| `npm start`            | Serve the existing export and inquiry API with Node                             |
| `npm run start:mock`   | Serve the existing export with a clearly labeled local mock adapter             |
| `npm run test:site`    | Check exported routes, metadata and local asset/navigation links                |
| `npm run test:browser` | Browser checks at 375, 768, 1024 and 1440px, accessibility and conversion flows |
| `npm run test:mobile`  | WebKit phone layout, touch, menu, text scaling, safe-area and motion checks     |

Install the browser before the first automated browser run:

```sh
npx playwright install chromium webkit
```

Windows checks use the standard installed Edge executable when available. `PLAYWRIGHT_EXECUTABLE_PATH` can select an alternative installed Chromium executable. Linux CI uses the installed Playwright Chromium. Screenshots go to ignored `output/qa/`, or the directory specified by `QA_OUTPUT_DIR`.

The mobile suite uses WebKit with an iPhone device profile and checks every exported route at 320, 360, 375, 390, 402, 430 and 440px portrait widths plus 844 × 390px landscape. It checks text rectangles as well as document width, 44px primary touch targets, menu scroll restoration, navigation, short viewports with a focused form field, 200% content text, simulated screen insets, user zoom and lightweight/reduced motion. These are browser-engine tests, not physical-device certification. If WebKit cannot launch on a Windows installation because its native libraries are unavailable, `$env:MOBILE_BROWSER='chromium'` runs the same layout suite in Chromium for local investigation. CI always runs the WebKit version on Linux; no fallback is automatic.

`app/mobile.css` owns the Safari safe-area tokens, fluid phone hero, content wrapping, touch targets and landscape adjustments. Keep `viewport-fit=cover` paired with the safe-area padding. User zoom remains enabled. The mobile menu locks and restores the background scroll position, while its own contents scroll independently. Reveals animate only transform/opacity after entering view and never depend on hidden content; touch devices use the light wireframe animation instead of creating a WebGL renderer. Pause and reduced-motion settings remain available.

## Site structure and content editing

For YAM-only commercial hosting, use **`npm run build:yam`** and upload the contents of `out/`. See the [YAM developer handoff](docs/yam-handoff.md) for the domain-root export, Google Forms delivery, ownership and final transfer checks.

Division logos and browser/Apple icons are mapped in `content/division-branding.ts`. See [brand maintenance](docs/brand.md) for the owner-supplied healthcare, construction and technology artwork and its responsive presentation.

| File                    | Public content or responsibility                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| `content/site.ts`       | Brand, verified contacts, public approval flags, base path and indexing gates            |
| `content/pages.ts`      | Parent content, edition catalogs, approach and legal drafts                              |
| `content/services.ts`   | Construction scope, trades, pricing guidance, FAQs and samples                           |
| `content/healthcare.ts` | Planned clinic management, care program operations and healthcare technology scope       |
| `content/technology.ts` | Digital marketing, software, e-commerce, data, managed IT and enterprise service catalog |
| `content/leadership.ts` | Centralized professional profiles, portraits, departments and confirmed locations        |
| `lib/validation.ts`     | Shared form schema and allowed selections                                                |
| `components/`           | Shared navigation, page layouts, sections and form UI                                    |
| `app/`                  | Static routes, metadata, sitemap, robots and branded 404                                 |
| `server/inquiry.ts`     | Shared server-side validation and email delivery                                         |
| `server/rate-limit.ts`  | Atomic shared limiter or explicit single-instance memory limiter                         |
| `api/inquiry.ts`        | Commercial Vercel Function adapter                                                       |
| `server/index.ts`       | Portable static host plus the same inquiry handler                                       |

Parent routes: `/`, `/about/`, `/divisions/`, `/purpose/`, `/leadership/`, `/contact/`, `/privacy/`, `/terms/`. Each division has its own homepage, `/services/`, `/approach/`, `/contact/`, `/privacy/` and `/terms/`. Construction also has `/request-quote/`. Parent profiles also export `/leadership/{slug}/index.html`, supporting direct links, sharing, refresh and browser navigation on GitHub Pages. Every route receives the corresponding edition's base path.

The construction content, pricing guidance and public imagery reuse the existing company website with the owner’s explicit authorization. YAM includes an eight-brand scrolling strip and `/portfolio/` with six category filters and 22 original drawings. `content/yam-portfolio.ts` centralizes brands, projects and qualified delivery highlights. Full-size PNGs remain intact; lightweight WebP covers and thumbnails keep initial loading small. Gallery controls support touch, keyboard arrows, Escape, focus/scroll restoration and full-size image links. The brand strip scrolls automatically without a visible pause button, pauses on hover/focus, stops offscreen and respects reduced motion. See [ASSETS.md](ASSETS.md) for every source. No project address, contract value, direct corporate endorsement, testimonial, accuracy percentage or rating claim is invented.

`site.legalName` is independent from the working brand and remains unset. The owner-confirmed healthcare direction is public as a **planned**, credentialing-first physician practice management catalog under Dr. Mahin Tahir. Six categories cover credentialing and practice launch, RCM, virtual administration, care program administration, quality and value-based care, and healthcare technology with RGC Tech and AI. The typed catalog in `content/healthcare.ts` drives homepage cards, the linked lifecycle, service inquiry mappings, intended specialties and three proposal packages. Internal pricing is not published. Independent U.S. practices with one to five providers are the initial focus; dental practices and hospitals are future expansion opportunities. The division remains in development. The business website does not deliver care, book clinical appointments or accept patient records, PHI or provider credentials. A healthcare launch requires founder authorization and regulatory, staffing, secure-system and contractual readiness; changing a flag alone does not launch services. Private healthcare planning, founder records and business documents belong outside the repository. Legal-name, metrics and other unverified flags remain off. Leadership portraits are enabled following the owner’s explicit image mapping. Sample deliverables are on following the owner’s reuse authorization.

RGC Tech and AI reproduces the scope of the owner’s YammTech service catalog: digital marketing/SEO, software and web development, e-commerce/Shopify, data/BI and managed IT, plus enterprise support and a website audit inquiry. The source and reuse authorization are recorded in [ASSETS.md](ASSETS.md). Advertising, analytics and e-commerce integrations described as services are not installed on this business website. Technology inquiry links preselect the matching form category; delivery remains disabled until the inbox is configured.

The owner-selected navy-and-gold RGC emblem supplies the public brand. `components/BrandLogo.tsx` shares a compact globe mark and readable company-name lockup across the header, mobile navigation and footer. The complete supplied artwork appears on `/about/`. Base-aware browser and Apple icons live with the optimized brand images in `public/images/brand/`. The public-brand flag is enabled following that selection; the remaining indexing and launch gates still apply. Source details and the compact-mark extraction prompt are in [docs/brand.md](docs/brand.md).

`content/leadership.ts` supplies the responsive team directory, thirteen dedicated static profile pages and global talent network. Cards show identity and location; detailed pages contain company-focused role summaries, expertise, responsibilities and expected contributions. Proposed appointments remain labeled, academic timelines are omitted and unfinished degrees are never presented as completed. Department/country filters and network statistics derive from the same data. The Philippines is planned expansion only. See [the directory maintenance guide](docs/team-directory.md) and [map licensing](THIRD-PARTY-NOTICES.md).

## GitHub Actions and Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs on pushes to `main`, pull requests and manual dispatches. Its matrix verifies Pages and commercial aggregate builds separately, each containing all four sites. Both run lint, types, unit tests, production build, exported-link checks and browser/accessibility checks. Only a successful `main` run can upload and deploy the **Pages** artifact. Pull requests do not publish. Deployment waits for both targets to pass. The job has read-only source permissions; only deployment receives Pages/OIDC write permissions.

Repository Settings → Pages → **Source: GitHub Actions** is required. Pages must be enabled before the first deployment. The exported `.nojekyll` preserves Next.js assets under `_next/`; `trailingSlash` creates a real directory/index file for each route, so direct loads and refreshes work without SPA rewrites.

Both hosting targets also run the WebKit mobile suite before deployment. Install dependencies for both engines with `npx playwright install --with-deps chromium webkit` on a supported Linux CI host.

A separate four-edition matrix verifies independent root exports for future subdomain hosting. It uses reserved example addresses for cross-site links and does not contact or configure a domain. Deployment waits for this matrix as well as both aggregate targets.

The Pages build forces the correct base path, preview origin, noindex setting and disabled server inquiry endpoint, even if a shell has commercial variables set. YAM uses its public Google Forms POST mapping independently of that endpoint. Use `SiteLink` for edition navigation, `asset()` for media, and native anchors with `divisionHref()` or `site.parentHref` where cross-edition navigation is intended. YAM has no parent or other-division navigation. Never manually prefix `next/link` URLs. `out/404.html` also contains the repository-prefixed asset paths.

For a different repository name, change the Pages base path/origin in `scripts/build-pages.mjs` and update repository/preview links. Rebuild after any base-path change.

## Four websites and future subdomains

The construction edition now trades as YAM Estimation, replacing RGC Construction. It stays in this repository at the existing construction preview path. Visitor links open our GitHub-hosted YAM preview rather than the existing external domain. The technology reference continues to inform content only. All four previews belong to this project:

| Website        | GitHub Pages preview                                                                  | Commercial aggregate path |
| -------------- | ------------------------------------------------------------------------------------- | ------------------------- |
| Parent company | [Rizvi Global Consulting](https://minhal-coding.github.io/rizvi-global/)              | /                         |
| Construction   | [YAM Estimation](https://minhal-coding.github.io/rizvi-global/construction/)          | /construction/            |
| Technology     | [RGC Tech and AI](https://minhal-coding.github.io/rizvi-global/technology/)           | /technology/              |
| Healthcare     | [RGC Healthcare Management](https://minhal-coding.github.io/rizvi-global/healthcare/) | /healthcare/              |

The YAM Estimation preview is ready for a later transfer to yamestimation.com; the owner will provide domain and hosting control separately. No DNS, registrar, current production website or paid service is changed by this rebrand. Each division has its own landing page, navigation, service catalog and inquiry flow. Construction includes authorized estimating samples. Technology and healthcare do not invent completed projects; add verified case studies when available.

YAM's owner-approved starting prices are **Starting at $50** for basic takeoffs and **Starting at $120** for standard takeoffs. Premium estimates require a custom quotation. These are minimum prices, with final fees based on drawings, trade coverage, complexity and deadline. Contact details and Google Forms delivery are centralized in `content/yam.ts`. The public email is `info@yamestimation.com`; no owner phone is published. Displaying the address does not configure the mailbox.

YAM has its own charcoal, gold and ivory identity, Bebas Neue/Manrope typography, editorial service rows and real estimating samples. Its React drawing animation is finite, replayable and respects reduced-motion preferences. The original supplied gold logo remains intact. See [the YAM design system](docs/yam-design.md). Other editions keep their existing visual systems.

`scripts/build-sites.mjs` builds each edition separately with its compile-time base path and CSP, then assembles the exports under one host. `out/build-config.json` records all edition roots and routes for QA. `.site-build/` is a temporary ignored directory removed after the build. Do not run concurrent Next.js development/build processes in this checkout.

For separate subdomains later, create four static-host projects from this repository. Set each project's build command to `npm run build:site` and output directory to `out`. Configure these public build variables:

| Variable                     | Purpose                                                    |
| ---------------------------- | ---------------------------------------------------------- |
| NEXT_PUBLIC_SITE_EDITION     | parent, construction, technology or healthcare             |
| NEXT_PUBLIC_BASE_PATH        | Empty for a root-domain/subdomain deployment               |
| NEXT_PUBLIC_SITE_URL         | That project's exact HTTPS origin                          |
| NEXT_PUBLIC_PARENT_URL       | Full HTTPS parent-company URL, with trailing slash         |
| NEXT_PUBLIC_CONSTRUCTION_URL | Full HTTPS construction subdomain URL                      |
| NEXT_PUBLIC_TECHNOLOGY_URL   | Full HTTPS technology subdomain URL                        |
| NEXT_PUBLIC_HEALTHCARE_URL   | Full HTTPS healthcare subdomain URL                        |
| NEXT_PUBLIC_GROUP_BASE_PATH  | Empty for separate subdomains; used for aggregate previews |

Configure all division destinations on **every** project, including the parent, then rebuild. Each project exports its own root routes and assets. For Vercel, override the project's build command to `npm run build:site`; the repository's default `vercel.json` builds the aggregate. Connect approved DNS records and HTTPS certificates through the chosen host. Actual addresses are undecided; no CNAME file is committed.

The Node server can serve either an aggregate or a single edition. Inquiry endpoints stay same-origin. For separate subdomains, deploy the API adapter on each host with its authorized origin and private server settings. Leave delivery disabled until the business inbox is ready.

To develop a division, set `NEXT_PUBLIC_SITE_EDITION` before `npm run dev`; for example, `$env:NEXT_PUBLIC_SITE_EDITION='construction'` in PowerShell. Set it to `parent` for the corporate site. Development renders one edition at a time. `npm run build` followed by `npm start` serves all four interconnected previews. `npm run build:site` exports just the selected edition. Aggregate QA commands check all four together.

## Inquiry and quotation forms

### Current state

**YAM:** see [developer handoff](docs/yam-handoff.md). Its forms validate entries and use a normal HTTPS POST to the owner's Google Form; responses enter the linked private Google Sheet. No server adapter, credentials or paid API is required. The Google confirmation page is the receipt; this implementation does not send custom email notifications. CI intercepts test POSTs and never sends test leads to Google.

**Other editions:** the inbox is intentionally unconfigured. Visitors see an availability notice. A locally validated form with an empty endpoint does **not** transmit its contents and reports that nothing was sent. The server independently returns `503` when delivery or required production safeguards are missing. GitHub Pages serves static files and cannot execute `api/inquiry.ts`. The adapter configuration below applies to those editions, not YAM.

### Local mock verification

Create a root-path build with a same-origin endpoint, then run the mock host. For PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = ''
$env:NEXT_PUBLIC_INQUIRY_ENDPOINT = '/api/inquiry'
npm run build
npm run start:mock
```

POSIX shells can use `NEXT_PUBLIC_INQUIRY_ENDPOINT=/api/inquiry npm run build`, followed by `npm run start:mock`. The mock validates the submission and displays **“Test complete. No email was sent.”** It logs no inquiry body and cannot operate in production. The browser check starts its own temporary mock server on port 4173, using the current export.

### Enabling real delivery later

Use an approved email provider/account and a verified sender domain. The implemented adapter uses [Resend’s email API](https://resend.com/docs/api-reference/emails/send-email). No provider account is created automatically. In the hosting environment:

| Variable                       | Visibility    | Value                                                                               |
| ------------------------------ | ------------- | ----------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_BASE_PATH`        | Public/build  | Empty for a root-domain commercial site                                             |
| `NEXT_PUBLIC_SITE_URL`         | Public/build  | Exact HTTPS origin, without a path                                                  |
| `NEXT_PUBLIC_INQUIRY_ENDPOINT` | Public/build  | `/api/inquiry` on the commercial host; blank on Pages                               |
| `NEXT_PUBLIC_SITE_LIVE`        | Public/build  | Keep `false` until launch approval gates are satisfied                              |
| `INQUIRY_ADAPTER`              | Server        | `resend`; default `disabled`                                                        |
| `RESEND_API_KEY`               | Secret/server | Restricted provider key                                                             |
| `INQUIRY_FROM`                 | Server        | Verified sender email address, without a display name                               |
| `INQUIRY_TO`                   | Server        | Authorized business recipient email address                                         |
| `ALLOWED_ORIGINS`              | Server        | Comma-separated exact permitted origins, without paths/trailing slashes             |
| `RATE_LIMIT_MODE`              | Server        | `redis` for serverless/multiple instances; `memory` only for a single Node instance |
| `RATE_LIMIT_REST_URL`          | Server        | Approved Redis-compatible HTTPS REST endpoint                                       |
| `RATE_LIMIT_REST_TOKEN`        | Secret/server | Token for the limiter                                                               |
| `RATE_LIMIT_SALT`              | Secret/server | Random private string of at least 32 characters                                     |
| `PORT`                         | Server        | Node listener port; defaults to 3000                                                |
| `TRUST_PROXY`                  | Server        | `true` only behind a trusted proxy that replaces forwarding headers                 |

Production fails closed if the limiter is unconfigured. Vercel requires shared Redis state and does not accept the memory limiter. A single Node instance can explicitly use memory; restarts reset its counters, so use shared state for stronger continuity. Do not create multiple replicas with memory-only limits.

The handler accepts same-origin JSON only, limits the body to 16KB, validates again server-side, enforces field limits, rejects control-character/header injection, uses fixed email subjects and plain text, checks a honeypot and limits attempts to five per network identifier per ten minutes. Redis increments and expiry are atomic; identifiers are HMAC-hashed and expire. The Node host uses the socket address unless a trusted proxy is explicitly configured. The Vercel adapter uses Vercel’s supplied client-address header. No body or credentials are logged. Provider/network failures never return a fabricated success. A receipt means provider acceptance; delivery to a final inbox still depends on the provider.

No file uploads, payments, customer accounts, CRM connection, analytics or patient/health data collection are implemented. Inquiry consent applies only to responding to the inquiry.

## Commercial hosting

### Vercel

The supplied `vercel.json` uses the **Other** framework preset (`framework: null`), `npm run build` and output directory `out`. This deliberately deploys the exported frontend together with the root `api/inquiry.ts` Node Function, rather than expecting a Next.js runtime API inside the export. See [Vercel static configuration](https://vercel.com/docs/project-configuration/vercel-json) and [Functions quickstart](https://vercel.com/docs/functions/quickstart).

When ready, import this GitHub repository into the approved Vercel team/project, use Node 24 and set the variables above for the appropriate environments. Keep the root base path empty. Set the correct site origin before building. Store credentials in encrypted host environment settings. Git integration can deploy subsequent commits automatically; configure deployment checks/branch protection so required CI succeeds before production promotion. Commercial hosting has been prepared, not activated or end-to-end tested against a real provider.

### Other commercial Node hosts

Run `npm ci`, set public build variables, run `npm run build`, then run `npm start` with server-only variables. Put the listener behind the host’s HTTPS termination/proxy. Preserve `/about/ → out/about/index.html`, static `_next/` resources and the branded `404.html`; route `/api/inquiry` to the included handler. Choose shared or explicit single-instance rate limiting as described above. Review access logging and do not capture request bodies.

## Custom domain later

No domain is purchased or configured. After an approved domain is available, add it to the chosen commercial host, follow that host’s current DNS instructions and verify HTTPS. Set `NEXT_PUBLIC_SITE_URL` to its exact origin, leave the commercial base path empty, update allowed inquiry origins and rebuild. Remove obsolete origins only after testing the cutover. Use a verified sender domain for email as a separate step. Keep GitHub Pages as the noindexed `/rizvi-global/` preview; a `CNAME` file is unnecessary for that setup. Refer to [GitHub Pages custom domain guidance](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Release and launch review

Before a source release, run:

```sh
npm run check
npm run build:pages
npm run test:site
npm run test:browser
```

Also build the commercial target with `/api/inquiry` configured and repeat export/browser checks to exercise the local mock success path. Browser checks audit each page at desktop and mobile sizes, check overflow at all four required widths, and exercise navigation/Escape/focus restoration, FAQs, form errors, unavailable delivery, mock success and the 404.

Before switching the public site to indexable/live, confirm the public brand and any legal name, final service scope and prices, public leadership titles, legal notices, privacy contact and retention policy, operational readiness and verified inquiry routing. Then update the approval flags in `content/site.ts`, set `NEXT_PUBLIC_SITE_LIVE=true`, rebuild and test. Draft legal pages remain noindexed. The healthcare division stays in development until its services and required safeguards are approved separately. Do a real delivery check using non-sensitive test information once the business inbox and provider are approved; no live email has been sent during development.

Do not commit `.env*`, keys, credentials, private founder details, planning documents or confidential project files. `.gitignore` excludes typical private document formats and local build/test outputs. Inspect `git diff --cached` before each push. The repo’s initial commit uses a GitHub noreply address.

## Design and accessibility

The site uses self-hosted Geist, semantic headings, visible focus, native disclosures, a modal mobile menu with native focus trapping/Escape handling, error announcements, appropriately sized controls and reduced-motion support. The palette and editorial layouts follow coordinated design references; the architectural hero is conceptual, not a client project. See [docs/design.md](docs/design.md) for the implementation and fidelity record.

The sites extend the existing enterprise design and owner-supplied React effects. The parent contains concise division introductions, purpose and team sections; detailed services, process, pricing and samples live in the divisions. The animated terrain lives in the technology edition. Motion components are isolated in `components/motion/`. The technology terrain loads Three.js only when needed, uses a static fallback, suppresses rendering when offscreen or hidden, caps pixel ratio/render frequency and disposes GPU resources on unmount. Visitors can pause background motion. Reduced-motion preferences disable the animated terrain and decorative transitions. No third-party scene, animation CDN or analytics requests are required.

Automated accessibility checks are evidence of tested rules, not a certification. Verify actual assistive-technology behavior and review final business/legal copy before launch. No performance score or compliance certification is claimed.

## Service cards and portraits

The YAM Estimation, RGC Healthcare Management and RGC Tech and AI catalogs use the shared `ServiceCards` component, with spotlight borders, subtle hover lift and staggered reveals. Responsive grids balance incomplete rows and become single-column on mobile. Homepage and overview entries share `DivisionCards`. Each card opens the correct form and prefills a message only for a recognized public catalog title; the backend still validates submissions independently. The owner-supplied leadership portraits are optimized locally without EXIF metadata and rendered through base-aware asset URLs. See [docs/service-cards.md](docs/service-cards.md) for reference, fidelity and verification details.

## Content security policy

Each production build inserts a CSP meta tag at the beginning of every exported HTML head. `lib/content-security.mjs` hashes the exact trusted Next.js bootstrap scripts; other inline scripts and inline event handlers are blocked. Scripts, connections, fonts and assets are restricted to this origin (images may also use data URLs); plugins and frames are blocked. Only YAM's `form-action` additionally permits `https://docs.google.com` for the native Google Forms submission. Inline styles remain allowed for React/CSS animation properties. Do not add third-party scripts or move the inquiry API to another origin without reviewing this policy and testing both build targets.

The Node host serves the page-specific policy as an HTTP header and adds `frame-ancestors 'none'`. Vercel configuration supplies framing protection separately while the HTML meta policy handles page-specific script hashes. GitHub Pages does not provide configurable response headers, so its meta policy cannot enforce framing protection; commercial hosts should retain the supplied security headers and HTTPS. Static export tests validate bootstrap hashes, and browser tests verify that an unknown inline script cannot run while navigation and forms still work.

These controls complement the server validation, origin restrictions, body limits and rate limiting described above. They are tested safeguards, not a guarantee that a website is invulnerable. Live email delivery still requires the approved inbox/provider configuration.
