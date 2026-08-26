/** Résolution du Chromium préinstallé de l'environnement. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const RACINE = '/opt/pw-browsers';

export function cheminChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  if (fs.existsSync(RACINE)) {
    for (const d of fs.readdirSync(RACINE)) {
      for (const rel of [
        'chrome-linux/chrome',
        'chrome-linux64/chrome',
        'chrome-headless-shell-linux64/chrome-headless-shell',
      ]) {
        const p = path.join(RACINE, d, rel);
        if (fs.existsSync(p)) return p;
      }
    }
  }
  return undefined;
}

export function lancer(opts = {}) {
  return chromium.launch({ executablePath: cheminChrome(), args: ['--no-sandbox'], ...opts });
}
