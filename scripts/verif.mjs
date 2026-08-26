/**
 * Passe de contrôle : rend chaque page à trois largeurs, capture une image,
 * et relève les défauts mécaniques (débordement horizontal, erreurs console,
 * images sans alternative, cibles tactiles trop petites).
 *   node scripts/verif.mjs   (le serveur de preview doit tourner sur :4321)
 */
import { lancer } from './nav.mjs';
import fs from 'node:fs';

const BASE = process.env.BASE ?? 'http://localhost:4321';
const PAGES = ['/', '/realisations', '/methode', '/offres', '/studio', '/devis', '/404'];
const ECRANS = [
  { nom: 'mobile',  largeur: 390,  hauteur: 844 },
  { nom: 'tablette', largeur: 834, hauteur: 1112 },
  { nom: 'desktop', largeur: 1440, hauteur: 900 },
];

fs.mkdirSync('captures', { recursive: true });
const nav = await lancer();
const defauts = [];

for (const ecran of ECRANS) {
  const ctx = await nav.newContext({
    viewport: { width: ecran.largeur, height: ecran.hauteur },
    deviceScaleFactor: 1,
  });
  for (const chemin of PAGES) {
    const page = await ctx.newPage();
    const erreurs = [];
    page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()));
    page.on('pageerror', (e) => erreurs.push(String(e)));

    await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' }).catch(() => {});
    const rep = await page.goto(BASE + chemin, { waitUntil: 'networkidle' });
    if (rep && rep.status() >= 400 && chemin !== '/404') {
      defauts.push(`${chemin} @${ecran.nom} — HTTP ${rep.status()}`);
    }
    try { await page.evaluate(() => document.fonts.ready); } catch {}
    await page.waitForTimeout(350);
    /* On parcourt la page pour déclencher les apparitions, puis on fige tout
       avant la capture : sinon on photographie un état transitoire. */
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = 'auto';
      const h = document.body.scrollHeight;
      for (let y = 0; y < h; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
      document.querySelectorAll('[data-monte]').forEach((el) => el.classList.add('vu'));
      document.querySelectorAll('.itin').forEach((el) => el.classList.add('vu'));
    });
    await page.waitForTimeout(900);

    const bilan = await page.evaluate(() => {
      const de = document.documentElement;
      const debord = de.scrollWidth - de.clientWidth;
      const coupables = [];
      if (debord > 1) {
        document.querySelectorAll('*').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && (r.right > de.clientWidth + 1 || r.left < -1)) {
            coupables.push(`${el.tagName.toLowerCase()}.${(el.className || '').toString().split(' ')[0]}`);
          }
        });
      }
      const imgsSansAlt = [...document.querySelectorAll('img:not([alt])')].length;
      const petitesCibles = [...document.querySelectorAll('a, button')]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24);
        })
        .map((el) => (el.textContent || '').trim().slice(0, 28) || el.tagName);
      const titres = [...document.querySelectorAll('h1')].length;
      return { debord, coupables: [...new Set(coupables)].slice(0, 6), imgsSansAlt, petitesCibles: [...new Set(petitesCibles)], titres };
    });

    if (bilan.debord > 1) defauts.push(`${chemin} @${ecran.nom} — débordement ${bilan.debord}px : ${bilan.coupables.join(', ')}`);
    if (bilan.imgsSansAlt) defauts.push(`${chemin} @${ecran.nom} — ${bilan.imgsSansAlt} <img> sans alt`);
    if (bilan.petitesCibles.length) defauts.push(`${chemin} @${ecran.nom} — cible <24px : ${bilan.petitesCibles.join(' | ')}`);
    if (bilan.titres !== 1) defauts.push(`${chemin} @${ecran.nom} — ${bilan.titres} <h1>`);
    if (erreurs.length) defauts.push(`${chemin} @${ecran.nom} — console : ${erreurs.slice(0, 2).join(' / ')}`);

    const nom = `captures/${ecran.nom}${chemin.replace(/\//g, '_') || '_accueil'}.png`;
    await page.screenshot({ path: nom, fullPage: true });
    await page.close();
  }
  await ctx.close();
}
await nav.close();

console.log(defauts.length ? '✗ DÉFAUTS\n' + defauts.map((d) => '  · ' + d).join('\n') : '✓ Aucun défaut mécanique relevé');
