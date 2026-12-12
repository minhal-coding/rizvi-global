# Rizvi Global

A responsive, fourteen-page consulting website built with Next.js App Router, React and strict TypeScript. Construction is the primary offering; healthcare remains visibly in development. Public content is editable in typed modules.

- **Repository:** [minhal-coding/rizvi-global](https://github.com/minhal-coding/rizvi-global)
- **Development preview:** [GitHub Pages](https://minhal-coding.github.io/rizvi-global/)
- **Commercial target:** static frontend plus a server-side inquiry function on Vercel, or the included single-instance Node server on a commercial host.

The Pages site is a noindexed development preview. The business inbox is not configured; inquiry and quote forms never report a successful delivery without an actual provider receipt. No paid service, commercial host or domain is activated by this repository.

## Requirements and setup

Use Node.js **24 LTS** and npm. Dependencies are locked in `package-lock.json`.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The development server renders the site; live inquiry delivery is disabled by default. Stop it before creating a production build because both use `.next`.

For local configuration, copy `.env.example` to `.env.local` for Next.js development/builds. The standalone Node server reads `.env`. Keep both untracked. Values prefixed `NEXT_PUBLIC_` are public and embedded at **build time**; changing them requires rebuilding. Server credentials must never use that prefix.

## Commands

| Command                | Purpose                                                                         |
| ---------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`          | Local Next.js development server                                                |
| `npm run check`        | ESLint, strict TypeScript and server/validation tests                           |
| `npm run build`        | Root-path commercial/static export to `out/`                                    |
| `npm run build:pages`  | Forced `/rizvi-global` preview build; forms off, noindex on                     |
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

The mobile suite uses WebKit with an iPhone device profile and checks all 14 routes at 320, 360, 375, 390, 402, 430 and 440px portrait widths plus 844 × 390px landscape. It checks text rectangles as well as document width, 44px primary touch targets, menu scroll restoration, navigation, short viewports with a focused form field, 200% content text, simulated screen insets, user zoom and lightweight/reduced motion. These are browser-engine tests, not physical-device certification. If WebKit cannot launch on a Windows installation because its native libraries are unavailable, `$env:MOBILE_BROWSER='chromium'` runs the same layout suite in Chromium for local investigation. CI always runs the WebKit version on Linux; no fallback is automatic.

`app/mobile.css` owns the Safari safe-area tokens, fluid phone hero, content wrapping, touch targets and landscape adjustments. Keep `viewport-fit=cover` paired with the safe-area padding. User zoom remains enabled. The mobile menu locks and restores the background scroll position, while its own contents scroll independently. Reveals animate only transform/opacity after entering view and never depend on hidden content; touch devices use the light wireframe animation instead of creating a WebGL renderer. Pause and reduced-motion settings remain available.

## Site structure and content editing

| File                    | Public content or responsibility                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| `content/site.ts`       | Brand, verified contacts, public approval flags, base path and indexing gates            |
| `content/pages.ts`      | About, service descriptions, industries, approach, insights and legal drafts             |
| `content/services.ts`   | Construction scope, trades, pricing guidance, FAQs and samples                           |
| `content/healthcare.ts` | Planned clinic management, care program operations and healthcare technology scope       |
| `content/technology.ts` | Digital marketing, software, e-commerce, data, managed IT and enterprise service catalog |
| `content/leadership.ts` | Public professional biographies and initials                                             |
| `lib/validation.ts`     | Shared form schema and allowed selections                                                |
| `components/`           | Shared navigation, page layouts, sections and form UI                                    |
| `app/`                  | Static routes, metadata, sitemap, robots and branded 404                                 |
| `server/inquiry.ts`     | Shared server-side validation and email delivery                                         |
| `server/rate-limit.ts`  | Atomic shared limiter or explicit single-instance memory limiter                         |
| `api/inquiry.ts`        | Commercial Vercel Function adapter                                                       |
| `server/index.ts`       | Portable static host plus the same inquiry handler                                       |

Routes: `/`, `/about/`, `/services/`, `/services/construction/`, `/services/healthcare/`, `/services/technology/`, `/industries/`, `/approach/`, `/leadership/`, `/insights/`, `/contact/`, `/request-quote/`, `/privacy/`, `/terms/`.

The construction content, pricing guidance and six public sample images reuse the existing company website with the owner’s explicit authorization. See [ASSETS.md](ASSETS.md). Sample titles describe the visible takeoff rather than infer project outcomes. Contact details stay hidden while unset. No client results, testimonials, accuracy percentage or rating claims are introduced.

`site.legalName` is independent from the working brand and remains unset. The owner-confirmed healthcare direction is public as a **planned** clinic management catalog under Dr. Mahin Tahir; the division remains in development. It includes virtual support, documentation, scheduling, verification, billing coordination, care program operations and practice technology. The business website does not deliver care, book clinical appointments or accept patient records. A healthcare launch requires updating its public status and completing operational preparation; changing a flag alone does not launch services. Private healthcare planning, founder records and business documents belong outside the repository. Legal-name, metrics and other unverified flags remain off. Leadership portraits are enabled following the owner’s explicit image mapping. Sample deliverables are on following the owner’s reuse authorization.

Technology & IT reproduces the scope of the owner’s YammTech service catalog: digital marketing/SEO, software and web development, e-commerce/Shopify, data/BI and managed IT, plus enterprise support and a website audit inquiry. The source and reuse authorization are recorded in [ASSETS.md](ASSETS.md). Advertising, analytics and e-commerce integrations described as services are not installed on this business website. Technology inquiry links preselect the matching form category; delivery remains disabled until the inbox is configured.

The owner-selected navy-and-gold RGC emblem supplies the public brand. `components/BrandLogo.tsx` shares a compact globe mark and readable company-name lockup across the header, mobile navigation and footer. The complete supplied artwork appears on `/about/`. Base-aware browser and Apple icons live with the optimized brand images in `public/images/brand/`. The public-brand flag is enabled following that selection; the remaining indexing and launch gates still apply. Source details and the compact-mark extraction prompt are in [docs/brand.md](docs/brand.md).

`content/leadership.ts` separates the leadership group from consulting associates. Muhammad Adnan's proposed strategy/director profile, Muhammad Hussain's proposed healthcare associate profile and Kazim Rizvi's proposed finance/operations associate profile use the owner-supplied biographies and portraits. Proposed status stays visible on both the homepage and detailed team page. Detailed profiles support location, expertise and responsibilities. Hussain's education remains final-year MBBS student and Kazim's remains current BBA studies; the healthcare division retains its existing developing status.

## GitHub Actions and Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs on pushes to `main`, pull requests and manual dispatches. Its two jobs in a matrix verify the Pages and commercial builds separately. Both run lint, types, unit tests, production build, exported-link checks and browser/accessibility checks. Only a successful `main` run can upload and deploy the **Pages** artifact. Pull requests do not publish. Deployment waits for both targets to pass. The job has read-only source permissions; only deployment receives Pages/OIDC write permissions.

Repository Settings → Pages → **Source: GitHub Actions** is required. Pages must be enabled before the first deployment. The exported `.nojekyll` preserves Next.js assets under `_next/`; `trailingSlash` creates a real directory/index file for each route, so direct loads and refreshes work without SPA rewrites.

Both hosting targets also run the WebKit mobile suite before deployment. Install dependencies for both engines with `npx playwright install --with-deps chromium webkit` on a supported Linux CI host.

The build script forces the correct base path, preview origin, noindex setting and disabled inquiry endpoint, even if a shell has commercial variables set. Use `next/link` for page links and `asset()` for public asset URLs. Never manually prefix `next/link` URLs. `out/404.html` also contains the repository-prefixed asset paths.

For a different repository name, change the Pages base path/origin in `scripts/build-pages.mjs` and update repository/preview links. Rebuild after any base-path change.

## Inquiry and quotation forms

### Current state

The inbox is intentionally unconfigured. Visitors see an availability notice. A locally validated form with an empty endpoint does **not** transmit its contents and reports that nothing was sent. The server independently returns `503` when delivery or required production safeguards are missing. GitHub Pages serves static files and cannot execute `api/inquiry.ts`.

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

The enterprise redesign uses open photographic service sections, broad desktop navigation and restrained adaptations of the owner-supplied React effects. Motion components are isolated in `components/motion/`. The technology terrain loads Three.js only when needed, uses a static fallback, suppresses rendering when offscreen or hidden, caps pixel ratio/render frequency and disposes GPU resources on unmount. Visitors can pause background motion. Reduced-motion preferences disable the animated terrain and decorative transitions. No third-party scene, animation CDN or analytics requests are required.

Automated accessibility checks are evidence of tested rules, not a certification. Verify actual assistive-technology behavior and review final business/legal copy before launch. No performance score or compliance certification is claimed.

## Service cards and portraits

Construction, healthcare and Technology & IT catalogs use the shared `ServiceCards` component, with spotlight borders, subtle hover lift and staggered reveals. Responsive grids balance incomplete rows and become single-column on mobile. Homepage and overview entries share `DivisionCards`. Each card opens the correct form and prefills a message only for a recognized public catalog title; the backend still validates submissions independently. The owner-supplied leadership portraits are optimized locally without EXIF metadata and rendered through base-aware asset URLs. See [docs/service-cards.md](docs/service-cards.md) for reference, fidelity and verification details.

## Content security policy

Each production build inserts a CSP meta tag at the beginning of every exported HTML head. `lib/content-security.mjs` hashes the exact trusted Next.js bootstrap scripts; other inline scripts and inline event handlers are blocked. Scripts, connections, fonts and assets are restricted to this origin (images may also use data URLs); plugins and frames are blocked. Inline styles remain allowed for React/CSS animation properties. Do not add third-party scripts or move the inquiry API to another origin without reviewing this policy and testing both build targets.

The Node host serves the page-specific policy as an HTTP header and adds `frame-ancestors 'none'`. Vercel configuration supplies framing protection separately while the HTML meta policy handles page-specific script hashes. GitHub Pages does not provide configurable response headers, so its meta policy cannot enforce framing protection; commercial hosts should retain the supplied security headers and HTTPS. Static export tests validate bootstrap hashes, and browser tests verify that an unknown inline script cannot run while navigation and forms still work.

These controls complement the server validation, origin restrictions, body limits and rate limiting described above. They are tested safeguards, not a guarantee that a website is invulnerable. Live email delivery still requires the approved inbox/provider configuration.
