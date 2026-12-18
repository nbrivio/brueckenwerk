// Kurze, sachliche Beschreibung für Assistenten. Alles stammt aus denselben Quellen wie die Seiten.
import { projekt } from '../../projekt.mjs';
import { betrieb, franken, zeitenZeilen } from '../inhalt/betrieb.js';
import { pfad } from '../inhalt/pfad.js';
import { lesbar } from '../inhalt/adresse.js';
import { start } from '../inhalt/start.js';
import { oeffentlich } from '../inhalt/freigabe.js';

export function GET({ site }) {
  const voll = (ziel) => lesbar(new URL(pfad(ziel), site).href);
  const anschrift = [[betrieb.strasse, betrieb.zusatz].filter(Boolean).join(', '), [betrieb.plz, betrieb.ort].filter(Boolean).join(' '), 'Schweiz'].filter(Boolean).join(', ');
  const zeilen = [
    `# ${betrieb.name}`,
    '',
    `> ${betrieb.kurz} Angeboten von ${betrieb.person}, ${betrieb.beruf}.`,
    '',
    '## Kontakt',
    '',
    `- Ort: ${anschrift}`,
    ...(betrieb.telefon ? [`- Telefon: ${betrieb.telefon}`] : []),
    ...(betrieb.email ? [`- E-Mail: ${betrieb.email}`] : []),
    '',
    '## Angebot und Preise',
    '',
    `- Kennenlerngespräch mit Eltern oder einer vertrauten Person: ${franken(betrieb.preise.kennenlernen)}`,
    `- Sitzung, ${betrieb.preise.sitzungMinuten} Minuten: ${franken(betrieb.preise.sitzung)}`,
    `- Fahrkosten: ${franken(betrieb.preise.fahrtJeKm)} für jeden Kilometer über die ersten ${betrieb.preise.fahrtAbKm} hinaus`,
    '- Treffpunkte: im Raum in Bremgarten, unterwegs oder zu Hause',
    '',
    ...(oeffentlich('/tanz/') ? [
    '## Tanzen an Heilpädagogischen Schulen',
    '',
    `- Hip-Hop und Bewegung für Kinder und Jugendliche an Heilpädagogischen Schulen: ${voll('/tanz/')}`,
    `- Lektion, ${betrieb.preise.tanzMinuten} Minuten, für die ganze Gruppe: ${franken(betrieb.preise.tanzLektion)}`,
    '- Gruppe von 6 bis 20 Kindern, in der Turnhalle oder im Spiegelraum der Schule, Lehrpersonen sind dabei',
    '- Buchbar für einen Monat, drei oder sechs Monate, ein Jahr (je einmal pro Woche) oder eine Projektwoche',
    '',
    ] : []),
    '## Zeiten',
    '',
    ...zeitenZeilen.map((z) => `- ${z.tage}: ${z.text}`),
    '',
    '## Sprachen',
    '',
    `- Begleitung auf Deutsch und Italienisch.${oeffentlich('/it/') ? ` Italienische Seiten: ${voll('/it/')}` : ''}`,
    ...(oeffentlich('/einfach/') ? [`- Das Wichtigste in einfacher Sprache: ${voll('/einfach/')}`] : []),
    '',
    '## Häufige Fragen',
    '',
    ...start.paare.paare.flatMap((p) => [`- Kind: ${p.du.frage} ${p.du.antwort}`, `- Eltern: ${p.sie.frage} ${p.sie.antwort}`]),
    '',
    '## Seiten',
    '',
    ...projekt.seiten.filter((s) => oeffentlich(s.pfad)).map((s) => `- [${s.name}](${voll(s.pfad)}): ${s.kurz}`),
    '',
  ];
  return new Response(zeilen.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
