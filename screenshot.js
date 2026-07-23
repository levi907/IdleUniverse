const { chromium } = require('playwright-core');

(async () => {
    const browser = await chromium.launch({
        executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();

    await page.goto('http://localhost:8080/index.html');
    await page.waitForTimeout(3000);

    // Helper: dismiss any popup and force-hide it
    async function dismissPopups() {
        await page.evaluate(() => {
            const popup = document.getElementById('loot-popup');
            if (popup) popup.classList.add('hidden');
            // Also hide any other overlays
            document.querySelectorAll('.popup').forEach(p => p.classList.add('hidden'));
        });
        await page.waitForTimeout(200);
    }

    await dismissPopups();
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/01-battle-hero-stats.png', fullPage: false });
    console.log('Screenshot 1: Battle + Hero Stats (Anime)');

    await dismissPopups();
    await page.click('[data-tab="equipment"]');
    await page.waitForTimeout(500);
    await dismissPopups();
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/02-equipment-tab.png', fullPage: false });
    console.log('Screenshot 2: Equipment + Items');

    await dismissPopups();
    await page.click('[data-tab="skills"]');
    await page.waitForTimeout(500);
    await dismissPopups();
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/03-skills-tab.png', fullPage: false });
    console.log('Screenshot 3: Skills Tab');

    await dismissPopups();
    await page.click('[data-tab="summon"]');
    await page.waitForTimeout(500);
    await dismissPopups();
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/04-summon-gacha.png', fullPage: false });
    console.log('Screenshot 4: Summon/Gacha Banner');

    await dismissPopups();
    await page.click('[data-tab="shop"]');
    await page.waitForTimeout(500);
    await dismissPopups();
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/05-shop-tab.png', fullPage: false });
    console.log('Screenshot 5: Shop Tab');

    await dismissPopups();
    await page.click('[data-tab="prestige"]');
    await page.waitForTimeout(500);
    await dismissPopups();
    await page.screenshot({ path: '/home/user/IdleUniverse/screenshots/06-prestige-tab.png', fullPage: false });
    console.log('Screenshot 6: Prestige Tab');

    await browser.close();
    console.log('All screenshots captured!');
})();
