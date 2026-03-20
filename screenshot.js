const { chromium } = require('playwright-core');

(async () => {
    const browser = await chromium.launch({
        executablePath: '/root/.cache/ms-playwright/chromium-1194/chrome-linux/chrome',
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();

    await page.goto('http://localhost:8080/index.html');
    await page.waitForTimeout(3000);

    // Screenshot 1: Main battle + hero stats tab
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/01-battle-hero-stats.png', fullPage: false });
    console.log('Screenshot 1: Battle + Hero Stats');

    // Screenshot 2: Equipment tab
    await page.click('[data-tab="equipment"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/02-equipment-tab.png', fullPage: false });
    console.log('Screenshot 2: Equipment Tab');

    // Screenshot 3: Skills tab
    await page.click('[data-tab="skills"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/03-skills-tab.png', fullPage: false });
    console.log('Screenshot 3: Skills Tab');

    // Screenshot 4: Shop tab
    await page.click('[data-tab="shop"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/04-shop-tab.png', fullPage: false });
    console.log('Screenshot 4: Shop Tab');

    // Screenshot 5: Prestige tab
    await page.click('[data-tab="prestige"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/05-prestige-tab.png', fullPage: false });
    console.log('Screenshot 5: Prestige Tab');

    await browser.close();
    console.log('All screenshots captured!');
})();
