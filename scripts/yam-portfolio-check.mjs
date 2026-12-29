import assert from 'node:assert/strict';
import AxeBuilder from '@axe-core/playwright';
import { yamProjects, yamClientBrands } from '../content/yam-portfolio.ts';

export async function verifyYamPortfolio(page, base, output, { standalone = false } = {}) {
  const website = standalone ? base : `${base}/construction`;
  const previous = page.viewportSize();
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto(`${website}/portfolio/`);
  assert.equal(await page.locator('.yam-project-card').count(), 6);
  await page.getByRole('button', { name: 'Commercial', exact: true }).click();
  assert.equal(await page.locator('.yam-project-card').count(), 1);
  assert.equal(await page.locator('.yam-project-title').innerText(), 'Commercial Plaza');
  await page.getByRole('button', { name: 'All projects', exact: true }).click();
  let audited = false;
  for (const project of yamProjects) {
    const trigger = page.getByRole('button', {
      name: `View ${project.title} gallery, ${project.images.length} drawings`,
      exact: true,
    });
    await trigger.scrollIntoViewIfNeeded();
    const position = await page.evaluate(() => scrollY);
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: project.title, exact: true });
    await dialog.waitFor();
    assert.equal(await page.evaluate(() => document.body.style.position), 'fixed');
    for (let drawing = 0; drawing < project.images.length; drawing++) {
      const image = dialog.locator('.yam-gallery-drawing img');
      assert.ok((await image.getAttribute('src')).endsWith(project.images[drawing]));
      await image.evaluate((image) => image.decode());
      assert.ok(await image.evaluate((image) => image.naturalWidth > 0));
      if (drawing < project.images.length - 1)
        await dialog.getByRole('button', { name: 'Next drawing', exact: true }).click();
    }
    await page.keyboard.press('ArrowRight');
    assert.ok(
      (await dialog.locator('.yam-gallery-drawing img').getAttribute('src')).endsWith(
        project.images[0],
      ),
    );
    await dialog.getByRole('button', { name: 'View drawing 2', exact: true }).click();
    assert.ok(
      (
        await dialog.getByRole('link', { name: /Open full-size drawing/ }).getAttribute('href')
      ).endsWith(project.images[1]),
    );
    if (!audited) {
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      assert.deepEqual(
        result.violations.map((item) => ({
          id: item.id,
          nodes: item.nodes.map((node) => node.target),
        })),
        [],
        'Open drawing gallery accessibility',
      );
      await page.screenshot({ path: `${output}/yam-gallery-desktop.png` });
      audited = true;
    }
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true);
    assert.ok(
      Math.abs((await page.evaluate(() => scrollY)) - position) <= 1,
      'Gallery restores scroll',
    );
    assert.equal(await page.evaluate(() => document.body.style.position), '');
  }
  await page.goto(`${website}/`);
  for (const brand of yamClientBrands) {
    const image = page.getByRole('img', { name: brand.name, exact: true });
    assert.equal(
      await image.count(),
      1,
      'Duplicated slider logos are hidden from assistive technology',
    );
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((image) => image.decode());
    assert.ok(
      await image.evaluate((image) => {
        const rect = image.getBoundingClientRect();
        const tile = image.closest('li').getBoundingClientRect();
        return rect.top >= tile.top && rect.bottom <= tile.bottom + 1 && rect.width <= tile.width;
      }),
      'Brand logo stays inside its tile',
    );
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('.yam-brand-viewport').scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector('.yam-brand-track')).animationPlayState === 'running',
  );
  assert.equal(
    await page.getByRole('button', { name: /brand slider/i }).count(),
    0,
    'The brand slider has no visible pause control',
  );
  await page.locator('.yam-brand-viewport').hover();
  assert.equal(
    await page
      .locator('.yam-brand-track')
      .evaluate((element) => getComputedStyle(element).animationPlayState),
    'paused',
  );
  await page.mouse.move(0, 0);
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector('.yam-brand-track')).animationPlayState === 'running',
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(
    () => getComputedStyle(document.querySelector('.yam-brand-track')).animationName === 'none',
  );
  await page.setViewportSize(previous);
  return 1;
}

export async function verifyYamMobileGallery(page, base, output, { standalone = false } = {}) {
  const website = standalone ? base : `${base}/construction`;
  for (const size of [
    { width: 390, height: 844 },
    { width: 844, height: 390 },
  ]) {
    await page.setViewportSize(size);
    await page.goto(`${website}/portfolio/`);
    const trigger = page.getByRole('button', {
      name: 'View Commercial Plaza gallery, 4 drawings',
      exact: true,
    });
    await trigger.tap();
    const dialog = page.getByRole('dialog', { name: 'Commercial Plaza', exact: true });
    await dialog.waitFor();
    const bounds = await dialog.boundingBox();
    assert.ok(
      bounds &&
        bounds.x >= 0 &&
        bounds.y >= 0 &&
        bounds.x + bounds.width <= size.width + 1 &&
        bounds.y + bounds.height <= size.height + 1,
      'Mobile gallery fits screen',
    );
    await dialog.getByRole('button', { name: 'Next drawing', exact: true }).tap();
    assert.ok(
      (await dialog.locator('.yam-gallery-drawing img').getAttribute('src')).endsWith(
        '/commercial-2.png',
      ),
    );
    await dialog.locator('.yam-gallery-drawing img').evaluate((image) => image.decode());
    await page.screenshot({ path: `${output}/yam-gallery-${size.width}.png`, scale: 'css' });
    await dialog.getByRole('button', { name: 'Close project gallery', exact: true }).tap();
    await dialog.waitFor({ state: 'hidden' });
    await page.waitForFunction(() => document.body.style.position === '');
    assert.equal(await page.evaluate(() => document.body.style.position), '');
  }
}
