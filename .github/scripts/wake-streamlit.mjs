// Visits each Streamlit app. If the "gone to sleep" page shows, clicks the wake-up button.
import { chromium } from 'playwright';

const urls = (process.env.APP_URLS || '').split(',').map(s => s.trim()).filter(Boolean);
const wakeButton = /get this app back up/i;
const appReady = 'iframe[title="streamlitApp"], [data-testid="stApp"]';

const browser = await chromium.launch();
let failures = 0;

for (const [i, url] of urls.entries()) {
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90_000 });
    const button = page.getByRole('button', { name: wakeButton }).first();
    const asleep = await button.waitFor({ state: 'visible', timeout: 20_000 }).then(() => true, () => false);
    if (asleep) {
      console.log(`${url} -> asleep, clicking the wake-up button`);
      await button.click();
      await page.waitForSelector(appReady, { timeout: 180_000 });
      console.log(`${url} -> app is back up`);
    } else {
      await page.waitForSelector(appReady, { timeout: 90_000 });
      console.log(`${url} -> already awake`);
    }
  } catch (err) {
    failures++;
    console.error(`${url} -> FAILED: ${err.message}`);
    await page.screenshot({ path: `fail-${i}.png` }).catch(() => {});
  }
  await context.close();
}

await browser.close();
process.exit(failures ? 1 : 0);
