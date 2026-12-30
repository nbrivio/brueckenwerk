import { z } from 'astro/zod';
import roh from '../../inhalt/betrieb.json';
import { istLive } from '../../kern/stufe.js';

// Eine Quelle für Name, Person, Ort und Kontakt: Kopf, Fuss, llms.txt und strukturierte Daten lesen hier.
// Was noch nicht bestätigt ist, bleibt null und erscheint nirgends. Erfunden wird nichts.
const uhr = z.string().regex(/^\d{2}:\d{2}$/, 'Uhrzeit als HH:MM');
const wochentag = z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);

const schema = z.object({
  name: z.string().min(1),
  person: z.string().min(1),
  beruf: z.string().min(1),
  kurz: z.string().min(20).max(160),
  ort: z.string().min(1),
  land: z.string().length(2),
  strasse: z.string().min(1).nullable(),
  // Lage im Haus, zum Beispiel das Stockwerk.
  zusatz: z.string().min(1).nullable().default(null),
  plz: z.string().regex(/^\d{4}$/).nullable(),
  email: z.email().nullable(),
  telefon: z.string().regex(/^\+41 \d{2} \d{3} \d{2} \d{2}$/, 'Telefon als +41 00 000 00 00').nullable(),
  instagram: z.url().nullable().default(null),
  // Verweis aus der Navigation der bisherigen Seite: «Kinder eine Stimme geben» führt zum Gemeinschaftswerk.
  stimme: z.object({ text: z.string().min(5).max(40), adresse: z.url() }).nullable().default(null),
  zeiten: z.array(
    z.object({
      tage: z.string().min(1),
      wochentage: z.array(wochentag).min(1),
      // Jedes Paar ist «von, bis». Leer heisst: keine festen Zeiten, dann sagt «hinweis», was gilt.
      offen: z.array(z.tuple([uhr, uhr]).refine(([von, bis]) => von < bis, '«von» liegt nach «bis».')),
      hinweis: z.string().min(1).optional(),
    }),
  ),
  // Beträge in Franken. Seiten, llms.txt und strukturierte Daten lesen hier.
  preise: z.object({
    kennenlernen: z.number().positive(),
    sitzung: z.number().positive(),
    sitzungMinuten: z.number().int().positive(),
    fahrtAbKm: z.number().positive(),
    fahrtJeKm: z.number().positive(),
    // Tanzangebot für Schulen: eine Lektion für die ganze Gruppe.
    tanzLektion: z.number().positive(),
    tanzMinuten: z.number().int().positive(),
  }),
});

export const betrieb = schema.parse(roh);

// Auf der richtigen Adresse braucht es einen Weg, Luana zu erreichen, und eine Anschrift im Impressum.
if (istLive) {
  const fehlt = ['strasse', 'plz', 'email', 'telefon'].filter((feld) => !betrieb[feld]);
  if (fehlt.length > 0) throw new Error(`inhalt/betrieb.json ist unvollständig: ${fehlt.join(', ')}`);
}

/** Telefonnummer für die Anzeige: geschützte Leerzeichen, damit sie nie umbricht. */
export const telefonAnzeige = betrieb.telefon?.replaceAll(' ', ' ') ?? null;

/** Telefonnummer für tel:-Verweise, ohne Leerzeichen. */
export const telefonZiel = betrieb.telefon ? `tel:${betrieb.telefon.replaceAll(' ', '')}` : null;

/** «09:00» wird «9», «13:30» wird «13.30». */
const lesbar = (zeit) => zeit.replace(/^0/, '').replace(':00', '').replace(':', '.');

/** Zeiten als Zeilen für die Anzeige. */
export const zeitenZeilen = betrieb.zeiten.map(({ tage, offen, hinweis }) => ({
  tage,
  text: offen.length === 0 ? (hinweis ?? 'geschlossen') : `${offen.map(([von, bis]) => `${lesbar(von)} bis ${lesbar(bis)}`).join(' und ')} Uhr`,
}));

/** Zeiten für die strukturierten Daten. */
export const zeitenDaten = betrieb.zeiten.flatMap(({ wochentage, offen }) =>
  offen.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: wochentage, opens, closes })),
);

/** Betrag mit geschütztem Leerzeichen: «CHF 70», «CHF 0.70». */
export const franken = (betrag) => `CHF\u00a0${Number.isInteger(betrag) ? betrag : betrag.toFixed(2)}`;

/** Routenplanung zum Raum. Der Verweis öffnet Google Maps, eingebettet wird nichts. */
export const route = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${betrieb.strasse}, ${betrieb.plz} ${betrieb.ort}`)}`;
