// Windows builds have no native menu bar, so the HTML one has to show up.
// The page marks itself as windows from the user agent; the host also tries
// to set it, but that injection can land before the document exists.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const editorURL = process.env.EDITOR_URL || pathToFileURL(path.resolve(__dirname, '../Resources/Editor/index.html')).href;

const WINDOWS_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0';
const MAC_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';

(async () => {
  const b = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
  try {
    const errors = [];
    async function check(name, fn) {
      try { await fn(); console.log('ok', name); }
      catch (e) { errors.push(name + ': ' + e.message); }
    }

    const p = await b.newPage({ userAgent: WINDOWS_UA, viewport: { width: 1100, height: 780 } });
    p.setDefaultTimeout(2500);
    await p.goto(editorURL);

    await check('the page marks itself as the windows host', async () => {
      assert.equal(await p.evaluate(() => document.documentElement.dataset.host), 'windows');
    });

    await check('the menu bar is visible on windows', async () => {
      assert.equal(await p.locator('#winbar').isVisible(), true);
      assert.ok((await p.locator('#winbar').boundingBox()).height > 0);
    });

    await check('every top level menu has a title', async () => {
      const titles = await p.locator('#winbar .winmenus > .menu > button').allInnerTexts();
      assert.deepEqual(titles, ['文件', '编辑', '段落', '格式', '显示', 'AIGC']);
    });

    await check('the file menu opens and shows its items', async () => {
      await p.locator('#winbar .winmenus > .menu > button', { hasText: '文件' }).hover();
      const pop = p.locator('#winbar .menu', { hasText: '文件' }).locator('.menu-pop');
      assert.equal(await pop.isVisible(), true);
      assert.deepEqual(await pop.locator('button').allInnerTexts(), ['打开', '保存', '另存为']);
    });

    await check('the paragraph menu lists every shortcut command', async () => {
      await p.locator('#winbar .winmenus > .menu > button', { hasText: '段落' }).hover();
      const pop = p.locator('#winbar .menu', { hasText: '段落' }).locator('.menu-pop');
      assert.equal(await pop.isVisible(), true);
      const items = await pop.locator('button').allInnerTexts();
      assert.equal(items.length, 26, items.join(','));
      assert.ok(items[0].startsWith('一级标题'), items[0]);
      assert.ok(items[0].includes('Ctrl+1'), items[0]);
    });

    await check('the menu bar is hidden on the mac host', async () => {
      const mac = await b.newPage({ userAgent: MAC_UA, viewport: { width: 1100, height: 780 } });
      mac.setDefaultTimeout(2500);
      await mac.goto(editorURL);
      assert.equal(await mac.evaluate(() => document.documentElement.dataset.host), 'mac');
      assert.equal(await mac.locator('#winbar').isVisible(), false);
      await mac.close();
    });

    if (errors.length) throw new Error(errors.join('\n'));
    console.log('all windows menu checks passed');
  } finally {
    await b.close();
  }
})().catch(e => { console.error(e.message); process.exit(1); });
