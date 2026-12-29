import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { teamMembers, memberLocation, profileHref } from '../content/leadership.ts';
import { getNetworkStats } from '../content/network.ts';
import { divisionBranding } from '../content/division-branding.ts';
import { divisionNames } from '../content/division-names.ts';
import { yamContact } from '../content/yam.ts';
import { verifyYamPortfolio } from './yam-portfolio-check.mjs';

const build = JSON.parse(readFileSync('out/build-config.json', 'utf8'));
const port = Number(process.env.QA_PORT || 4173);
const origin = `http://127.0.0.1:${port}`;
const base = `${origin}${build.basePath}`;
const output = resolve(process.env.QA_OUTPUT_DIR || 'output/qa');
mkdirSync(output, { recursive: true });
const server = spawn(process.execPath, ['server/index.ts'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: {
    ...process.env,
    PORT: String(port),
    NODE_ENV: 'development',
    INQUIRY_ADAPTER: 'mock',
    RATE_LIMIT_MODE: 'memory',
    ALLOWED_ORIGINS: origin,
  },
});
await new Promise((done, reject) => {
  server.stdout.once('data', done);
  server.once('error', reject);
  server.once('exit', (code) => reject(new Error(`Server exited: ${code}`)));
});
const edgePath = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const browser = await chromium
  .launch({
    executablePath:
      process.env.PLAYWRIGHT_EXECUTABLE_PATH ||
      (process.platform === 'win32' && existsSync(edgePath) ? edgePath : undefined),
  })
  .catch((error) => {
    server.kill();
    throw error;
  });
const context = await browser.newContext({
  viewport: { width: 1440, height: 960 },
  reducedMotion: 'reduce',
});
const page = await context.newPage();
const errors = [];
const externalRequests = new Set();
const googlePosts = [];
await page.route(yamContact.googleForm.action, async (route) => {
  assert.equal(route.request().method(), 'POST', 'Google inquiry uses POST');
  googlePosts.push(new URLSearchParams(route.request().postData()));
  await route.fulfill({
    status: 200,
    contentType: 'text/html',
    body: '<!doctype html><html lang="en"><head><title>Local Google Forms test</title></head><body><main><h1>Local test: no inquiry sent</h1><p>The test intercepted this POST. Nothing was sent to Google.</p></main></body></html>',
  });
});
page.on('pageerror', (error) => errors.push(error.message));
page.on('request', (request) => {
  if (
    new URL(request.url()).origin !== origin &&
    !(request.url() === yamContact.googleForm.action && request.method() === 'POST')
  )
    externalRequests.add(request.url());
});
const routes = build.routes;
const landings = ['', 'construction', 'technology', 'healthcare'];
let audits = 0;
try {
  for (const width of [1440, 1024, 768, 375]) {
    await page.setViewportSize({ width, height: 960 });
    for (const route of routes) {
      const response = await page.goto(`${base}/${route ? route + '/' : ''}`);
      assert.equal(response.status(), 200, `${route} at ${width}`);
      await page.locator('h1').waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('h1').count(), 1, `One h1: ${route}`);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `Horizontal overflow: ${route} at ${width}`,
      );
      if (width === 1440 || width === 375) {
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        assert.deepEqual(
          results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
          [],
          `Accessibility: ${route} at ${width}`,
        );
        audits++;
      }
      if (landings.includes(route)) {
        const brandSources = await page
          .locator('header .brand-home img, .footer-brand img')
          .evaluateAll((images) => images.map((image) => image.getAttribute('src')));
        assert.ok(
          brandSources.every((src) => src.endsWith('.png')),
          'Brand artwork is served as PNG',
        );
        if (route) {
          const branding = divisionBranding[route];
          const prefix = `${build.basePath}/${route}`;
          assert.equal(
            await page.locator('.header-inner .brand-symbol').getAttribute('src'),
            `${prefix}${route === 'construction' ? branding.logoOnDark : branding.markOnDark}`,
            'Each division has its own navigation logo',
          );
          assert.equal(
            await page.locator('.footer-brand .division-brand-artwork img').getAttribute('src'),
            `${prefix}${branding.logoOnDark}`,
            'Each division displays its transparent full artwork on navy',
          );
          assert.equal(
            await page.locator('link[rel="apple-touch-icon"]').getAttribute('href'),
            `${prefix}${branding.iconPrefix}-apple-icon.png`,
            'Each division has its own Apple icon',
          );
        }
        await page.locator('.hero-image img').evaluate((image) => image.decode());
        if (route === 'construction') {
          assert.equal(
            await page
              .locator('footer a')
              .evaluateAll(
                (links, prefix) =>
                  links.every(
                    (link) =>
                      link.href.startsWith(prefix) ||
                      link.href.startsWith('mailto:') ||
                      link.href.startsWith('tel:'),
                  ),
                `${base}/construction/`,
              ),
            true,
            'YAM footer is fully standalone',
          );
          assert.deepEqual(
            await page.locator('.count-up-number').allTextContents(),
            ['35,000+', 'US$25M+'],
            'Reduced motion displays approved final figures immediately',
          );
          assert.ok(
            await page.locator('.yam-drawing-sheet').evaluate((frame) => {
              const sheet = frame.getBoundingClientRect();
              const image = frame.querySelector('img').getBoundingClientRect();
              return (
                image.left >= sheet.left &&
                image.top >= sheet.top &&
                image.right <= sheet.right + 1 &&
                image.bottom <= sheet.bottom + 1
              );
            }),
            `YAM drawing stays inside its paper frame at ${width}px`,
          );
        }
        if (route) await page.screenshot({ path: `${output}/${route}-home-${width}.png` });
        if (!route) {
          assert.equal(
            await page
              .locator('main .service-card, main .process-rail, main .construction-pricing')
              .count(),
            0,
            'Parent stays a concise company overview',
          );
        }
      }
      if (route === '' || (route === 'contact' && [1440, 375].includes(width)))
        await page.screenshot({
          path: `${output}/${route || 'home'}-${width}.png`,
          fullPage: route === 'contact',
        });
      if (
        ['healthcare/services', 'technology/services'].includes(route) &&
        [1440, 375].includes(width)
      ) {
        const name = route.split('/')[0];
        await page.screenshot({ path: `${output}/${name}-${width}.png`, fullPage: width === 1440 });
        if (width === 1440)
          await page
            .locator('.editorial-section')
            .nth(1)
            .screenshot({ path: `${output}/${name}-services.png` });
        if (route === 'technology/services' && width === 1440)
          await page
            .locator('.catalog-section')
            .first()
            .screenshot({ path: `${output}/technology-marketing-cards.png` });
      }
      if (route === '' && width === 1440) {
        for (const image of await page.locator('.expertise-photo img, .team-portrait img').all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate((element) => element.decode());
        }
        await page.getByRole('heading', { level: 1 }).scrollIntoViewIfNeeded();
        await page.screenshot({ path: `${output}/home-full.png`, fullPage: true });
        for (const section of ['why-section', 'leadership-section', 'cta-band'])
          await page.locator(`.${section}`).screenshot({ path: `${output}/${section}.png` });
      }
      if (route === 'construction/services' && width === 1440) {
        for (const image of await page.locator('.sample-grid img').all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate((element) => element.decode());
          assert.ok(await image.evaluate((element) => element.naturalWidth > 0));
        }
        await page.getByRole('heading', { level: 1 }).click();
        await page
          .locator('.construction-pricing')
          .screenshot({ path: `${output}/construction-pricing.png` });
        await page
          .locator('.detail-service-list')
          .screenshot({ path: `${output}/construction-service-cards.png` });
        await page
          .locator('.sample-section')
          .screenshot({ path: `${output}/construction-samples.png` });
      }
      if (route === 'leadership' && [1440, 375].includes(width)) {
        for (const image of await page.locator('.team-portrait img').all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate((element) => element.decode());
          assert.ok(await image.evaluate((element) => element.naturalWidth > 0));
        }
        await page.getByRole('heading', { level: 1 }).scrollIntoViewIfNeeded();
        await page.screenshot({ path: `${output}/leadership-${width}.png`, fullPage: true });
      }
      if (route === 'leadership') {
        assert.equal(
          await page
            .locator('.team-directory-grid')
            .first()
            .evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length),
          { 1440: 4, 1024: 3, 768: 2, 375: 1 }[width],
          'Responsive directory columns',
        );
        for (const group of await page.locator('.team-directory-grid').all()) {
          const heights = await group
            .locator('.team-card')
            .evaluateAll((cards) => cards.map((card) => card.getBoundingClientRect().height));
          assert.ok(
            Math.max(...heights) - Math.min(...heights) < 1,
            'Cards within each department have equal heights',
          );
        }
      }
      if (
        [
          'leadership/muhammad-irteza',
          'leadership/muhammad-raza',
          'leadership/mishaal-fatima-naqvi',
        ].includes(route) &&
        [1440, 375].includes(width)
      ) {
        await page.screenshot({
          path: `${output}/${route.split('/')[1]}-${width}.png`,
          fullPage: true,
        });
      }
    }
  }
  audits += await verifyYamPortfolio(page, base, output);
  for (const edition of ['construction', 'technology', 'healthcare']) {
    await page.goto(`${base}/divisions/`);
    await page
      .locator(`.division-card .expertise-photo[href="${build.basePath}/${edition}/"]`)
      .click();
    await page.waitForURL(`${base}/${edition}/`);
    assert.equal(
      await page.locator('.division-identity').count(),
      0,
      'Division content follows the header without a duplicate identity strip',
    );
    assert.equal(
      await page.locator('header #nav-company').count(),
      0,
      'Division header has no parent-company menu',
    );
    assert.equal(
      await page
        .locator('header')
        .getByRole('link', { name: /parent company/i })
        .count(),
      0,
      'Division mobile menu has no parent-company link',
    );
    const headerDestinations = await page
      .locator('header a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    assert.ok(
      headerDestinations.every((href) => href.startsWith(`${build.basePath}/${edition}/`)),
      'All desktop and mobile header destinations stay within the division',
    );
    if (edition === 'construction') {
      assert.equal(
        await page
          .locator('footer')
          .getByRole('link', { name: /parent company/i })
          .count(),
        0,
      );
    } else {
      await page
        .locator('footer')
        .getByRole('link', { name: 'Visit our parent company', exact: true })
        .click();
      await page.waitForURL(`${base}/`);
      assert.equal(await page.locator('h1').innerText(), 'Three disciplines.\nOne shared vision.');
    }
  }
  await page.goto(`${base}/`);
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  assert.equal(await page.getByRole('dialog').isVisible(), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog').isVisible(), false);
  assert.equal(
    await page
      .getByRole('button', { name: 'Open navigation menu' })
      .evaluate((el) => el === document.activeElement),
    true,
  );
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Contact', exact: true })
    .click();
  await page.waitForURL('**/contact/');
  assert.ok(page.url().endsWith('/contact/'));
  assert.equal(await page.getByRole('dialog').isVisible(), false);
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto(`${base}/`);
  const expertiseMenu = page.getByRole('button', { name: 'Our divisions', exact: true });
  await expertiseMenu.click();
  assert.equal(await expertiseMenu.getAttribute('aria-expanded'), 'true');
  const megaAudit = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  assert.deepEqual(
    megaAudit.violations.map((v) => v.id),
    [],
    'Open mega menu accessibility',
  );
  audits++;
  await page.screenshot({ path: `${output}/mega-menu.png` });
  await page.keyboard.press('Escape');
  assert.equal(await expertiseMenu.getAttribute('aria-expanded'), 'false');
  assert.ok(await expertiseMenu.evaluate((element) => element === document.activeElement));
  await expertiseMenu.click();
  await page
    .getByRole('navigation', { name: 'Expertise navigation', exact: true })
    .getByRole('link', { name: new RegExp(`^${divisionNames.construction}`) })
    .click();
  await page.waitForURL('**/construction/');
  await page.goto(`${base}/`);
  await page
    .getByRole('navigation', { name: 'Main navigation', exact: true })
    .getByRole('link', { name: 'Our team', exact: true })
    .click();
  await page.waitForURL('**/leadership/');
  assert.equal(await page.getByRole('link', { name: /LinkedIn/i }).count(), 0);
  assert.equal(await page.locator('.team-card').count(), teamMembers.length);
  for (const person of teamMembers) {
    const card = page.getByRole('link', {
      name: `View profile: ${person.name}, ${person.role}`,
      exact: true,
    });
    assert.equal(await card.locator('.team-proposed').count(), person.status ? 1 : 0);
    if (person.status) assert.equal(await card.locator('.team-proposed').isVisible(), true);
    await card.click();
    await page.waitForURL(`**${profileHref(person)}`);
    assert.equal(await page.locator('h1').textContent(), person.name);
    assert.equal(
      await page.locator('.profile-identity .team-proposed').count(),
      person.status ? 1 : 0,
      'Each profile preserves its appointment status',
    );
    if (person.status) {
      assert.equal(await page.locator('.profile-identity .team-proposed').isVisible(), true);
      assert.equal(
        await page
          .getByRole('heading', { name: 'Intended Responsibilities & Delivery', exact: true })
          .count(),
        1,
        'Unconfirmed responsibilities are explicitly intended duties',
      );
    }
    assert.equal(
      await page.locator('.profile-portrait img').getAttribute('src'),
      `${build.basePath}${person.photo}`,
    );
    assert.ok(
      (await page.locator('.profile-identity').textContent()).includes(memberLocation(person)),
    );
    await page.reload();
    assert.equal(
      await page.locator('h1').textContent(),
      person.name,
      'Direct refresh preserves profile',
    );
    await page.getByRole('link', { name: 'Back to Our Team', exact: true }).click();
    await page.waitForURL('**/leadership/');
  }
  await page.getByLabel('Country', { exact: true }).selectOption('Germany');
  const germanyMembers = teamMembers.filter((person) => person.country === 'Germany');
  assert.equal(await page.locator('.team-card').count(), germanyMembers.length);
  const germanyNames = await page.locator('.team-card h3, .team-card h4').allTextContents();
  assert.deepEqual(germanyNames.sort(), germanyMembers.map((person) => person.name).sort());
  await page
    .getByLabel('Department', { exact: true })
    .selectOption('Healthcare Management & Consulting');
  assert.equal(await page.locator('.team-card').count(), 0);
  assert.equal(await page.getByRole('status').textContent(), '0 professionals');
  await page.getByRole('button', { name: 'Clear filters', exact: true }).click();
  assert.equal(await page.locator('.team-card').count(), teamMembers.length);
  const global = page.locator('.global-network');
  const statistics = getNetworkStats();
  await global.screenshot({ path: `${output}/global-network.png` });
  assert.deepEqual(
    await global.locator('.network-stats dd').allTextContents(),
    Object.values(statistics).map(String),
  );
  await global.getByRole('button', { name: 'Philippines Planned Expansion', exact: true }).click();
  assert.equal(await global.locator('.network-location-panel h3').textContent(), 'Philippines');
  assert.equal(
    await global.locator('.network-location-panel .planned-label').textContent(),
    'Planned Expansion',
  );
  assert.equal(await global.locator('.network-people a').count(), 0);
  for (const country of [...new Set(teamMembers.map((person) => person.country))]) {
    await global.getByRole('button', { name: country, exact: true }).click();
    const people = teamMembers.filter((person) => person.country === country);
    assert.equal(await global.locator('.network-people a').count(), people.length);
    for (const person of people) {
      const link = global.locator(
        `.network-people a[href="${build.basePath}${profileHref(person)}"]`,
      );
      assert.equal(
        await link.getByText('Proposed role', { exact: true }).count(),
        person.status ? 1 : 0,
      );
    }
  }
  await global.getByRole('button', { name: 'Pakistan', exact: true }).click();
  assert.equal(
    await global.locator('.network-people a').count(),
    teamMembers.filter((person) => person.country === 'Pakistan').length,
  );
  const mapLink = global.locator('.network-people a').first();
  await mapLink.focus();
  await page.keyboard.press('Enter');
  await page.waitForURL('**/leadership/*/');
  await page.goBack();
  await page.waitForURL('**/leadership/');
  assert.equal(
    await global
      .locator('.network-connection')
      .evaluateAll((paths) =>
        paths.every((path) => getComputedStyle(path).animationName === 'none'),
      ),
    true,
    'Reduced motion disables map animation',
  );
  await page.getByRole('link', { name: 'Join Our Global Network', exact: true }).click();
  await page.waitForURL('**/contact/');
  await page.goto(`${base}/construction/services/`);
  const faq = page.getByText('Is an estimate a guaranteed construction cost?', { exact: true });
  await faq.click();
  assert.equal(
    await page.getByText('No. Estimates support project decisions', { exact: false }).isVisible(),
    true,
  );
  await page.goto(`${base}/technology/services/`);
  await page.getByRole('link', { name: 'Discuss this service: Google Ads', exact: true }).click();
  await page.waitForURL('**/contact/?interest=technology&service=Google+Ads');
  assert.equal(await page.locator('#interest').inputValue(), 'RGC Tech and AI');
  assert.equal(await page.locator('#message').inputValue(), 'I would like to discuss Google Ads.');
  await page.goto(`${base}/construction/services/`);
  await page
    .getByRole('link', { name: 'Discuss this service: Quantity takeoffs', exact: true })
    .click();
  await page.waitForURL('**/request-quote/?interest=construction&service=Quantity+takeoffs');
  assert.equal(
    await page.locator('#message').inputValue(),
    'I would like to discuss Quantity takeoffs.',
  );
  await page.goto(`${base}/healthcare/services/`);
  await page
    .getByRole('link', { name: 'Discuss this service: Virtual medical assistants', exact: true })
    .click();
  await page.waitForURL('**/contact/?interest=healthcare&service=Virtual+medical+assistants');
  assert.equal(
    await page.locator('#interest').inputValue(),
    'RGC Healthcare Management · Planning inquiry',
  );
  assert.equal(
    await page.locator('#message').inputValue(),
    'I would like to discuss Virtual medical assistants.',
  );
  await page.goto(`${base}/contact/?interest=technology&service=Not-a-public-service`);
  assert.equal(await page.locator('#message').inputValue(), '', 'Unknown service query is ignored');
  await page.goto(`${base}/technology/services/`);
  await page.getByRole('link', { name: 'Request a website audit', exact: true }).click();
  await page.waitForURL('**/contact/?interest=technology');
  assert.equal(await page.locator('#interest').inputValue(), 'RGC Tech and AI');
  await page.goto(`${base}/healthcare/services/`);
  await page.getByRole('link', { name: 'Discuss Your Practice', exact: true }).last().click();
  await page.waitForURL('**/contact/?interest=healthcare');
  assert.equal(
    await page.locator('#interest').inputValue(),
    'RGC Healthcare Management · Planning inquiry',
  );
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
  assert.equal(
    await page
      .getByRole('alert')
      .filter({ hasText: 'Please review the highlighted fields.' })
      .isVisible(),
    true,
  );
  await page.getByLabel('Name *', { exact: true }).fill('Example Contact');
  await page.getByLabel('Work email *', { exact: true }).fill('contact@example.com');
  await page.getByLabel('Organization *', { exact: true }).fill('Example Company');
  await page
    .getByLabel('Message *', { exact: true })
    .fill('Test business inquiry; no private information.');
  await page.locator('#consent').check();
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
  if (build.inquiryEndpoint) {
    await page.getByText('Test complete. No email was sent.', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Start another inquiry' }).click();
    await page.getByLabel('Name *', { exact: true }).fill('Example Contact');
    await page.getByLabel('Work email *', { exact: true }).fill('contact@example.com');
    await page.getByLabel('Organization *', { exact: true }).fill('Example Company');
    await page.locator('#interest').selectOption(divisionNames.construction);
    await page
      .getByLabel('Message *', { exact: true })
      .fill('Retain this test message on delivery failure.');
    await page.locator('#consent').check();
    await page.route('**/api/inquiry', (route) =>
      route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Your inquiry could not be delivered. Please try again later.',
        }),
      }),
    );
    await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
    await page
      .getByRole('alert')
      .filter({ hasText: 'Your inquiry could not be delivered.' })
      .waitFor();
    assert.equal(
      await page.locator('#message').inputValue(),
      'Retain this test message on delivery failure.',
    );
    await page.unroute('**/api/inquiry');
  } else
    await page
      .getByRole('alert')
      .filter({ hasText: 'Your information has not been sent.' })
      .waitFor();
  await page.goto(`${base}/construction/contact/`);
  assert.equal(
    await page.locator('.contact-channels a').first().getAttribute('href'),
    'mailto:info@yamestimation.com',
  );
  await page.getByLabel('Name *', { exact: true }).fill('Example Contact');
  await page.getByLabel('Work email *', { exact: true }).fill('contact@example.com');
  await page.getByLabel('Organization *', { exact: true }).fill('Example Company');
  await page.getByLabel('Message *', { exact: true }).fill('Example Google contact inquiry.');
  await page.locator('#consent').check();
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
  await page.getByRole('heading', { name: 'Local test: no inquiry sent', exact: true }).waitFor();
  assert.equal(googlePosts.length, 1);
  assert.equal(googlePosts[0].get(yamContact.googleForm.fields.kind), 'General inquiry');
  assert.equal(googlePosts[0].get(yamContact.googleForm.fields.email), 'contact@example.com');
  assert.equal(
    googlePosts[0].get(yamContact.googleForm.fields.message),
    'Example Google contact inquiry.',
  );
  await page.goBack();
  await page.waitForURL('**/construction/contact/');
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).waitFor();
  await page.waitForFunction(() => !document.querySelector('button.form-submit')?.disabled);
  assert.equal(
    await page.getByRole('button', { name: 'Send inquiry', exact: true }).isEnabled(),
    true,
    'Back navigation releases submission state',
  );
  await page.goto(`${base}/construction/request-quote/`);
  // Verify service and package links reach a form with the correct planning inquiry.
  for (const service of [
    'Medicare PECOS enrollment',
    'Kidney Disease Education (KDE) administrative support',
    'Practice 360',
  ]) {
    await page.goto(`${base}/healthcare/services/`);
    const query = new URLSearchParams({ interest: 'healthcare', service });
    await page.locator(`main a[href$="?${query}"]`).first().click();
    await page.waitForURL(/healthcare\/contact/);
    await page.waitForFunction(
      (title) =>
        document.querySelector('textarea[name="message"]')?.value ===
        `I would like to discuss ${title}.`,
      service,
    );
    assert.ok(
      (await page.locator('.sensitive-notice').innerText()).includes('provider credentials'),
    );
    assert.equal(
      await page.locator('input[type="file"]').count(),
      0,
      'Public form accepts no files',
    );
  }
  await page.goto(`${base}/construction/request-quote/`);
  await page.getByRole('button', { name: 'Request an estimate', exact: true }).click();
  assert.ok((await page.locator('.error-summary').innerText()).includes('services'));
  await page.getByLabel('Name *', { exact: true }).fill('Example Contact');
  await page.getByLabel('Work email *', { exact: true }).fill('contact@example.com');
  await page.getByLabel('Company *', { exact: true }).fill('Example Company');
  await page.getByLabel('Project name *', { exact: true }).fill('Example project');
  await page.getByLabel('Project type *', { exact: true }).selectOption('Commercial');
  await page.getByLabel('Quantity takeoffs', { exact: true }).check();
  await page.getByLabel('Trade / scope of work *', { exact: true }).selectOption('Flooring');
  await page.getByLabel('Approximate scope *', { exact: true }).fill('Example high-level scope.');
  await page.getByLabel('Message *', { exact: true }).fill('Example quotation inquiry.');
  await page.locator('#consent').check();
  await page.getByRole('button', { name: 'Request an estimate', exact: true }).click();
  await page.getByRole('heading', { name: 'Local test: no inquiry sent', exact: true }).waitFor();
  assert.equal(googlePosts.length, 2);
  assert.equal(googlePosts[1].get(yamContact.googleForm.fields.kind), 'Estimate request');
  assert.ok(googlePosts[1].get(yamContact.googleForm.fields.project).includes('Example project'));
  assert.ok(googlePosts[1].get(yamContact.googleForm.fields.project).includes('Flooring'));
  assert.equal(googlePosts[1].get(yamContact.googleForm.fields.services), 'Quantity takeoffs');
  assert.equal((await page.goto(`${base}/missing-page/`)).status(), 404);
  await page.getByRole('heading', { name: 'Let’s get you back on track.' }).waitFor();
  assert.deepEqual(errors, [], 'Browser runtime errors');
  assert.deepEqual([...externalRequests], [], 'Runtime assets and requests stay on this origin');
  await page.evaluate(() => {
    const script = document.createElement('script');
    script.textContent = 'window.__unexpectedInlineExecution = true';
    document.head.append(script);
  });
  assert.equal(
    await page.evaluate(() => window.__unexpectedInlineExecution),
    undefined,
    'CSP blocks unknown inline scripts',
  );
  const motionContext = await browser.newContext({
    viewport: { width: 1440, height: 960 },
    reducedMotion: 'no-preference',
  });
  const motionPage = await motionContext.newPage();
  const motionErrors = [];
  motionPage.on('pageerror', (error) => motionErrors.push(error.message));
  await motionPage.goto(`${base}/`);
  const photo = motionPage.locator('.division-card').first();
  await photo.scrollIntoViewIfNeeded();
  await photo.hover();
  await motionPage.waitForFunction(() =>
    document.querySelector('.division-card').style.getPropertyValue('--pointer-x').endsWith('px'),
  );
  await motionPage.goto(`${base}/technology/`);
  await motionPage.locator('.technology-band').scrollIntoViewIfNeeded();
  const pause = motionPage.getByRole('button', { name: 'Pause background animation', exact: true });
  await pause.click();
  assert.equal(await motionPage.locator('.ambient-hills').getAttribute('data-paused'), 'true');
  await motionPage.getByRole('button', { name: 'Play background animation', exact: true }).click();
  assert.equal(await motionPage.locator('.ambient-hills').getAttribute('data-paused'), 'false');
  await motionPage.locator('.scramble-text').hover();
  await motionPage.waitForFunction(
    () =>
      document.querySelector('.scramble-text [aria-hidden="true"]').textContent ===
      'RGC Tech and AI',
  );
  await motionPage.waitForFunction(() =>
    ['true', 'fallback'].includes(document.querySelector('.ambient-hills').dataset.rendered),
  );
  await motionPage.screenshot({ path: `${output}/motion-enabled.png` });
  await motionPage.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(
    await motionPage
      .getByRole('button', { name: 'Pause background animation', exact: true })
      .isVisible(),
    false,
  );
  assert.deepEqual(motionErrors, [], 'Animation runtime errors');
  await motionPage.emulateMedia({ reducedMotion: 'no-preference' });
  await motionPage.goto(`${base}/technology/services/`);
  const serviceCard = motionPage.locator('.service-card').nth(1);
  await serviceCard.hover();
  await motionPage.waitForFunction(() =>
    document
      .querySelectorAll('.service-card')[1]
      .style.getPropertyValue('--pointer-x')
      .endsWith('px'),
  );
  await motionPage
    .locator('.catalog-section')
    .first()
    .screenshot({ path: `${output}/service-card-hover.png` });
  await motionPage.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(
    await serviceCard.evaluate((element) => getComputedStyle(element).transform),
    'none',
    'Reduced motion disables card lift',
  );
  await motionPage.emulateMedia({ reducedMotion: 'no-preference' });
  await motionPage.goto(`${base}/construction/`);
  await motionPage.evaluate(() => document.fonts.ready);
  assert.match(
    await motionPage.locator('h1').evaluate((element) => getComputedStyle(element).fontFamily),
    /Bebas Neue/,
    'YAM uses its independent display typography',
  );
  assert.match(
    await motionPage.locator('body').evaluate((element) => getComputedStyle(element).fontFamily),
    /Manrope/,
    'YAM body typography is locally served Manrope',
  );
  await motionPage.waitForFunction(() =>
    [...document.querySelectorAll('.count-up')].every(
      (counter) => counter.dataset.countState === 'waiting',
    ),
  );
  const counterSizes = await motionPage
    .locator('.count-up')
    .evaluateAll((elements) =>
      elements.map((element) => ({ width: element.offsetWidth, height: element.offsetHeight })),
    );
  await motionPage.locator('.count-up').first().scrollIntoViewIfNeeded();
  await motionPage.waitForFunction(() => {
    const counter = document.querySelector('.count-up');
    const value = counter.querySelector('.count-up-number').textContent;
    return counter.dataset.countState === 'running' && value !== '0+' && value !== '35,000+';
  });
  await motionPage.waitForFunction(() =>
    [...document.querySelectorAll('.count-up')].every(
      (counter) => counter.dataset.countState === 'complete',
    ),
  );
  assert.deepEqual(await motionPage.locator('.count-up-number').allTextContents(), [
    '35,000+',
    'US$25M+',
  ]);
  assert.deepEqual(
    await motionPage
      .locator('.count-up')
      .evaluateAll((elements) =>
        elements.map((element) => ({ width: element.offsetWidth, height: element.offsetHeight })),
      ),
    counterSizes,
    'Counter space stays stable throughout the animation',
  );
  await motionPage.screenshot({ path: `${output}/yam-count-up-desktop.png` });
  await motionPage.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await motionPage.locator('.count-up').first().scrollIntoViewIfNeeded();
  assert.deepEqual(
    await motionPage
      .locator('.count-up')
      .evaluateAll((elements) => elements.map((element) => element.dataset.countState)),
    ['complete', 'complete'],
    'Scrolling back does not restart completed counts',
  );
  await motionPage.getByRole('button', { name: 'Replay drawing animation' }).click();
  await motionPage.waitForFunction(() =>
    [...document.querySelectorAll('.yam-measure-path')].some((path) =>
      path
        .getAnimations()
        .some((animation) => animation.playState === 'running' && animation.currentTime > 100),
    ),
  );
  await motionPage.waitForFunction(() =>
    document
      .querySelector('.yam-drawing-sheet')
      .getAnimations({ subtree: true })
      .every((animation) => animation.playState !== 'running'),
  );
  await motionPage.getByRole('button', { name: 'Replay drawing animation' }).click();
  await motionPage.emulateMedia({ reducedMotion: 'reduce' });
  await motionPage.waitForFunction(
    () =>
      document.querySelector('.yam-drawing-sheet').getAnimations({ subtree: true }).length === 0,
  );
  await motionPage.getByRole('button', { name: 'Replay drawing animation' }).click();
  assert.equal(
    await motionPage
      .locator('.yam-drawing-sheet')
      .evaluate((element) => element.getAnimations({ subtree: true }).length),
    0,
    'Reduced motion prevents drawing replay',
  );
  await motionPage.screenshot({ path: `${output}/yam-home-1440.png`, fullPage: true });
  assert.deepEqual(motionErrors, [], 'YAM animation runtime errors');
  await motionContext.close();
  const noScriptContext = await browser.newContext({ javaScriptEnabled: false });
  const noScriptPage = await noScriptContext.newPage();
  await noScriptPage.goto(`${base}/construction/`);
  assert.deepEqual(
    await noScriptPage.locator('.count-up-number').allTextContents(),
    ['35,000+', 'US$25M+'],
    'Final business figures remain visible without JavaScript',
  );
  await noScriptPage.goto(`${base}/construction/contact/`);
  assert.equal(
    await noScriptPage.locator('.google-inquiry-form').isVisible(),
    false,
    'Without JavaScript the custom form cannot submit unmapped fields',
  );
  assert.equal(
    await noScriptPage.locator('.inquiry-fallback a[href^="mailto:"]').getAttribute('href'),
    'mailto:info@yamestimation.com',
    'No-JavaScript contact fallback',
  );
  assert.equal(
    await noScriptPage.locator('.inquiry-fallback a').first().getAttribute('href'),
    yamContact.googleForm.viewUrl,
  );
  await noScriptContext.close();
  await page.setViewportSize({ width: 1036, height: 1518 });
  await page.goto(`${base}/`);
  await page.locator('.hero-image img').evaluate((image) => image.decode());
  await page.screenshot({ path: `${output}/home-concept-native.png` });
  await page.setViewportSize({ width: 960, height: 1640 });
  await page.goto(`${base}/technology/services/`);
  await page.screenshot({ path: `${output}/cards-concept-native.png` });
  console.log(
    `Verified ${routes.length} routes at 375/768/1024/1440px, ${audits} accessibility audits, mega/mobile navigation, FAQ, forms, delivery states, CSP, self-hosted assets, motion controls, reduced motion and 404. Screenshots: ${output}`,
  );
} catch (error) {
  await page.screenshot({ path: `${output}/failure.png`, fullPage: true }).catch(() => {});
  console.error(
    'Failed browser state:',
    page.url(),
    (await page.locator('body').innerText()).slice(0, 1400),
    errors,
  );
  throw error;
} finally {
  await browser.close();
  server.kill();
}
