const assert = require('node:assert/strict');
const { chromium } = require(`${process.env.RUNNER_TEMP}/browser/node_modules/playwright-core`);

async function check() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const origin = 'http://127.0.0.1:3000';
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', async dialog => {
      errors.push(dialog.message());
      await dialog.dismiss();
    });
    const [auth] = await Promise.all([
      page.waitForResponse(`${origin}/api/auth/me`),
      page.goto(`${origin}/login`),
    ]);
    assert.equal(auth.status(), 200);
    assert.equal(Number((await auth.json()).resultCode), 401);
    await page.locator('.login_box input[title="아이디"]').waitFor();
    assert.equal(page.url(), `${origin}/login`);

    const [main] = await Promise.all([
      page.waitForResponse(`${origin}/api/mainPage`),
      page.locator('.header .logo a.w').click(),
    ]);
    assert.equal(main.status(), 200);
    const { resultCode, result } = await main.json();
    assert.equal(Number(resultCode), 200);
    for (const [name, items] of [['notice', result.notiList], ['gallery', result.galList]]) {
      assert.ok(Array.isArray(items));
      const list = page.locator(`.mini_board .${name} ul`);
      if (items.length) {
        await list.locator('li a').first().waitFor({ state: 'attached' });
        const titles = await list.locator('li a').allTextContents();
        assert.equal(titles.length, items.length);
        items.forEach((item, i) => assert.ok(titles[i].startsWith(item.nttSj)));
      } else {
        assert.equal(await list.textContent(), '검색된 결과가 없습니다.');
      }
      console.log(`${name}: ${items.length} items`);
    }
    assert.equal(page.url(), `${origin}/`);
    assert.deepEqual(errors, []);
    console.log(`Chrome ${browser.version()}: anonymous login page and main page passed`);
  } finally {
    await browser.close();
  }
}

check().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
