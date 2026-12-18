// Opens the Streamlit demo in a real browser so Streamlit Community Cloud
// counts it as a visit, and presses the wake-up button if the app is asleep.
// Run by .github/workflows/keep-demo-awake.yml on a schedule.
//
// Usage: node scripts/wake-demo.mjs [url]
// Needs the `playwright` package. Set PW_CHANNEL=chrome to use a locally
// installed Chrome instead of Playwright's own Chromium.
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'https://smart-sales-recommender.streamlit.app/';
const READY_TEXT = 'Product Recommendation System';
const WAKE_BUTTON = /get this app back up/i;

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 });

  // The sleep page and the app are both drawn by JavaScript after
  // domcontentloaded, so keep polling for either one. isVisible() never
  // waits, so a single check right after goto() used to miss the wake button
  // on a sleeping app, and the run then timed out.
  const wake = page.getByRole('button', { name: WAKE_BUTTON });

  // The app itself renders inside an iframe on *.streamlit.app.
  const ready = async () => {
    for (const frame of page.frames()) {
      if (await frame.getByText(READY_TEXT).first().isVisible().catch(() => false)) return true;
    }
    return false;
  };

  let clicked = false;
  const deadline = Date.now() + 300_000;
  while (!(await ready())) {
    if (Date.now() > deadline) throw new Error(`"${READY_TEXT}" did not appear within 5 minutes`);
    if (await wake.isVisible().catch(() => false)) {
      console.log(clicked ? 'Wake button is back, pressing it again.' : 'App was asleep, waking it up.');
      await wake.click().catch(() => {});
      clicked = true;
    }
    await page.waitForTimeout(5_000);
  }
  if (!clicked) console.log('App was awake.');
  // Stay a little so the visit registers as an active session.
  await page.waitForTimeout(20_000);
  console.log('App is up.');
} finally {
  await browser.close();
}
