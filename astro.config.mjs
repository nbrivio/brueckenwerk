import { defineConfig } from 'astro/config';
import { execFileSync } from 'node:child_process';
import { copyFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import { projekt } from './projekt.mjs';
import { weiterleitungen } from './src/inhalt/weiterleitungen.js';

// Adresse, Unterpfad und Stufe kommen aus der Umgebung, damit dieselbe Quelle auf der Testadresse
// und später auf der richtigen Adresse läuft.
const stufe = process.env.SITE_STUFE || 'test';
if (stufe === 'live' && !projekt.hauptadresse) {
  throw new Error('Für «live» fehlt die Hauptadresse in projekt.mjs.');
}
const site = process.env.SITE_ADRESSE || (stufe === 'live' ? projekt.hauptadresse : projekt.testadresse);
const base = process.env.SITE_PFAD || '/';

// Letzte inhaltliche Änderung je Seite, aus der Versionsgeschichte der Dateien, aus denen sie entsteht.
// So steht in der Sitemap ein ehrliches Datum und nicht der Tag des täglichen Neubaus.
// Vor dem ersten Commit gilt das Änderungsdatum der Dateien.
function geaendert(adresse) {
  const pfad = new URL(adresse).pathname.slice(base.replace(/\/$/, '').length) || '/';
  const quellen = projekt.seiten.find((seite) => seite.pfad === pfad)?.quellen;
  if (!quellen) return undefined;
  try {
    const datum = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...quellen], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (datum) return datum;
  } catch {
    // Kein Repository: weiter mit dem Datum der Dateien.
  }
  return new Date(Math.max(...quellen.map((quelle) => statSync(quelle).mtimeMs))).toISOString();
}

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: Object.fromEntries(
    Object.entries(weiterleitungen).map(([von, nach]) => [von, `${base.replace(/\/$/, '')}${nach}`]),
  ),
  markdown: { syntaxHighlight: false },
  integrations: [
    sitemap({
      // Interne Arbeitsseiten gehören nicht in die Sitemap.
      filter: (seite) => !seite.includes('/grundlagen/'),
      serialize: (eintrag) => ({ ...eintrag, lastmod: geaendert(eintrag.url) }),
    }),
    {
      // Wer die Sitemap der bisherigen Seite unter /sitemap.xml eingereicht hat, findet sie weiter dort.
      name: 'sitemap-alter-pfad',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const ordner = fileURLToPath(dir);
          copyFileSync(`${ordner}sitemap-index.xml`, `${ordner}sitemap.xml`);
        },
      },
    },
  ],
  security: {
    // GitHub Pages erlaubt keine eigenen Server-Kopfzeilen, deshalb als Meta-Angabe.
    // Stile und Skripte werden beim Bau mit Prüfsummen eingetragen. Die Seite spricht mit keinem Server.
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self' data:",
        "font-src 'self'",
        "manifest-src 'self'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
    },
  },
});
