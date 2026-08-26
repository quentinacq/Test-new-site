/**
 * Génère public/og.png (1200×630) à partir d'un gabarit HTML rendu par Chromium.
 * Lancer après toute modification de la marque :   node scripts/og.mjs
 */
import { lancer } from './nav.mjs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const racine = path.dirname(fileURLToPath(import.meta.url));
const sortie = path.join(racine, '..', 'public', 'og.png');

const url = (rel) => 'file://' + path.join(racine, '..', 'node_modules', rel);
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8">

<style>
  @font-face { font-family:'Fraunces'; src:url(${url('@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2')}) format('woff2'); font-weight:100 900; }
  @font-face { font-family:'Instrument Sans'; src:url(${url('@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2')}) format('woff2'); font-weight:100 900; }
  * { margin:0; box-sizing:border-box; }
  body {
    width:1200px; height:630px; display:flex; flex-direction:column;
    justify-content:space-between; padding:76px 84px;
    background:#F7F2E9; color:#1E1A15;
    font-family:'Instrument Sans',system-ui,sans-serif; position:relative; overflow:hidden;
  }
  body::after {
    content:''; position:absolute; inset:0; opacity:.4; mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.22'/%3E%3C/svg%3E");
  }
  .haut { display:flex; align-items:center; gap:16px; position:relative; z-index:1; }
  .haut span { font-family:'Fraunces',serif; font-size:30px; font-weight:600; letter-spacing:-.025em; }
  h1 {
    position:relative; z-index:1;
    font-family:'Fraunces',serif; font-weight:400; font-size:82px; line-height:1.02;
    letter-spacing:-.038em; max-width:19ch;
  }
  .bas { display:flex; align-items:center; justify-content:space-between; gap:24px; position:relative; z-index:1; }
  .bas p { font-size:24px; color:#574E43; }
  .puce { display:inline-block; background:#B44E1E; color:#FBF8F2; font-size:20px; font-weight:600;
          padding:12px 22px; border-radius:4px; }
</style></head><body>
  <div class="haut">
    <svg width="44" height="44" viewBox="0 0 32 32" fill="none" stroke="#B44E1E" stroke-width="1.7">
      <circle cx="16" cy="16" r="13.1"/><circle cx="16" cy="8.4" r="2.9" stroke-width="1.5"/>
      <circle cx="22.6" cy="19.8" r="2.9" stroke-width="1.5"/><circle cx="9.4" cy="19.8" r="2.9" stroke-width="1.5"/>
      <circle cx="16" cy="16" r="2.6" fill="#B44E1E" stroke="none"/>
    </svg>
    <span>Studio Bobine</span>
  </div>
  <h1>Vous avez filmé le voyage. Reste à en faire un film.</h1>
  <div class="bas">
    <p>Montage vidéo à distance · dès 89 € · livré en 48h</p>
    <span class="puce">Devis gratuit sous 24h</span>
  </div>
</body></html>`;

const nav = await lancer();
const page = await nav.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
try { await page.evaluate(() => document.fonts.ready); } catch {}
await page.waitForTimeout(600);
await page.screenshot({ path: sortie, type: 'png' });
await nav.close();
console.log('✓ og.png généré →', sortie);
