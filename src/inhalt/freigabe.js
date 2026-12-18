// Welche Seiten auf der richtigen Adresse erscheinen.
// Eine Seite ist ein Entwurf, solange in einer ihrer Textdateien (projekt.mjs, «quellen») «freigegeben» auf false steht.
// Auf der Testadresse erscheint alles, mit Vermerk. Auf der richtigen Adresse wird ein Entwurf zurückgehalten:
// nicht ausgeliefert, nicht im Menü, nicht in der Sitemap, in llms.txt und in den Sprachverweisen.
// Sobald Luana einen Text freigibt und «freigegeben» auf true steht, erscheint die Seite beim nächsten Bau von selbst.
import { readFileSync } from 'node:fs';
import { projekt } from '../../projekt.mjs';

const stufe = process.env.SITE_STUFE || 'test';

function freigegeben(quelle) {
  if (!quelle.startsWith('inhalt/')) return true;
  const text = readFileSync(quelle, 'utf8');
  if (quelle.endsWith('.json')) return JSON.parse(text).freigegeben !== false;
  if (quelle.endsWith('.md')) return !/^freigegeben:\s*false\s*$/m.test(text.split(/^---\s*$/m)[1] ?? '');
  return true;
}

/** Pfade (ohne Unterpfad) der Seiten, deren Texte noch nicht freigegeben sind. */
export const entwuerfe = new Set(projekt.seiten.filter((s) => !s.quellen.every(freigegeben)).map((s) => s.pfad));

/** Pfade, die in diesem Bau zurückgehalten werden: auf der richtigen Adresse die Entwürfe, sonst keine. */
export const zurueckgehalten = stufe === 'live' ? entwuerfe : new Set();

/** Ob eine Seite (Pfad ohne Unterpfad, mit Schrägstrich am Schluss) in diesem Bau erscheint. */
export const oeffentlich = (ziel) => !zurueckgehalten.has(ziel);
