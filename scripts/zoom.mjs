import { lancer } from './nav.mjs';
const BASE = 'http://localhost:4321';
const cibles = JSON.parse(process.argv[2]);
const nav = await lancer();
for (const c of cibles) {
  const ctx = await nav.newContext({ viewport: { width: c.w, height: c.h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(BASE + c.url, { waitUntil: 'networkidle' });
  try { await page.evaluate(() => document.fonts.ready); } catch {}
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('[data-monte]').forEach((e) => e.classList.add('vu'));
    document.querySelectorAll('.itin').forEach((e) => e.classList.add('vu'));
  });
  if (c.y) await page.evaluate((y) => window.scrollTo(0, y), c.y);
  await page.waitForTimeout(700);
  await page.screenshot({ path: c.out });
  await ctx.close();
  console.log('→', c.out);
}
await nav.close();
