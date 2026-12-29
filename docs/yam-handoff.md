# YAM Estimation developer handoff

YAM is a standalone estimating website. Its header, footer and public pages contain no parent-company or other-division navigation. The repository also retains the separate RGC websites; do not upload the aggregate export to YAM's domain.

## Build YAM for the domain root

Use Node.js 24. Download the GitHub ZIP, extract it and run in the extracted project directory:

```sh
npm ci
npm run check
npm run build:yam
npm run test:site
```

Upload the **contents of `out/`** to the static hosting document root. The build exports only YAM, with root-relative navigation and locally served assets. It does not require a Node server, API keys or a paid form service. Keep the `.nojekyll` file when hosting the export on GitHub Pages. The existing repository preview continues to use `/rizvi-global/construction/`; `build:yam` removes that preview prefix for commercial hosting.

`NEXT_PUBLIC_SITE_URL` sets the canonical origin and defaults to `https://yamestimation.com` for this command. This prepares files only; it does not change DNS, transfer the domain or modify the existing live domain. Before public launch, review indexing and legal/business settings in `content/site.ts` and the host environment. Preview builds remain noindex by default.

## Live inquiry delivery

Both Contact and Request an Estimate validate the visitor's entries and submit them to the owner's published Google Form using a normal HTTPS POST. Google's actual confirmation page is the receipt. There is no opaque `no-cors` fetch, iframe success guess, client-side API key or dependency on a GitHub Pages backend.

Google Forms saves submissions to the linked private response spreadsheet. The form was created in the owner's signed-in Google account. Only the public responder URL and field identifiers are in `content/yam.ts`; Google credentials and private spreadsheet identifiers are not stored in the repository.

- Public contact email: **info@yamestimation.com**. It is displayed as a clickable email link; publishing it does not configure or verify the mailbox itself.
- No owner phone number is published until a business number is supplied.
- General contact and estimate submissions share the same Google Form. All quote details, trade coverage, deadline and requested services are preserved.
- Google Forms does not require a Google sign-in to respond. Required common fields and email validation are configured in the form itself.
- Response summaries and response editing are disabled. The response spreadsheet is private to its owner.
- Visitors are told Google processes their inquiry, and the privacy page describes the flow. No confidential drawings or uploads are requested.
- Without JavaScript, visitors get the business email alternative. The site never reports delivery as successful unless the visitor reaches Google's actual confirmation.
- Google sends no custom email from `info@yamestimation.com` through this implementation. The owner can enable Google Forms' built-in response notifications in the form editor if wanted.

The owner has the Google Form editor and linked response sheet in their browser. To change questions, keep the field mapping in `content/yam.ts` synchronized. Deleting and recreating a question changes its entry identifier. A form can be paused from Google Forms; do not claim submissions were received while it is paused. Once the domain is live, update the Google Form's confirmation message to link to the final domain instead of the GitHub preview.

## Verification before transfer

Open `/`, `/portfolio/`, `/services/`, `/approach/`, `/contact/`, `/request-quote/`, `/privacy/` and `/terms/` on the staged host. Verify all eight brand logos, automatic sliding, hover/focus pause and reduced motion. Test every project filter and all 22 drawings, next/previous controls, thumbnails, Escape, focus restoration and full-size links. Also check the mobile menu, drawing replay, scroll reveals, one-time business counters and email link. Submit a clearly labeled test contact and quote and verify the entries in Google Forms and its response sheet. CI uses intercepted test POSTs so routine builds never create fake client records.

Portfolio and logo assets are included locally in the export, so they continue to work after the old hosting is replaced. `content/yam-portfolio.ts` controls the six galleries and brand order. Original PNG drawings are preserved in `public/images/portfolio/`, with smaller WebP previews for cards and thumbnails. The eight source logos are PNGs in `public/images/clients/`.

The GitHub Actions workflow also verifies standalone root exports, repository-path and commercial aggregate builds, accessibility, mobile layouts and iPhone WebKit interactions before deployment.
