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

  const wake = page.getByRole('button', { name: WAKE_BUTTON });
  if (await wake.isVisible({ timeout: 15_000 }).catch(() => false)) {
    console.log('App was asleep, waking it up…');
    await wake.click();
  } else {
    console.log('App was awake.');
  }

  // The app itself renders inside an iframe on *.streamlit.app.
  const ready = async () => {
    for (const frame of page.frames()) {
      if (await frame.getByText(READY_TEXT).first().isVisible().catch(() => false)) return true;
    }
    return false;
  };
  const deadline = Date.now() + 240_000;
  while (!(await ready())) {
    if (Date.now() > deadline) throw new Error(`"${READY_TEXT}" did not appear within 4 minutes`);
    await page.waitForTimeout(5_000);
  }
  // Stay a little so the visit registers as an active session.
  await page.waitForTimeout(20_000);
  console.log('App is up.');
} finally {
  await browser.close();
}
