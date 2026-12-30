// Kurze, sachliche Beschreibung für Assistenten. Kontakt und Seitenliste schreibt der Kern, hier steht der Rest.
import { llms } from '../../kern/seiten/llms.js';
import { oeffentlich } from '../../kern/freigabe.js';
import { betrieb, franken, zeitenZeilen } from '../inhalt/betrieb.js';
import { start } from '../inhalt/start.js';

const { preise } = betrieb;

export const GET = llms([
  ['Angebot und Preise', [
    `Kennenlerngespräch mit Eltern oder einer vertrauten Person: ${franken(preise.kennenlernen)}`,
    `Sitzung, ${preise.sitzungMinuten} Minuten: ${franken(preise.sitzung)}`,
    `Fahrkosten: ${franken(preise.fahrtJeKm)} für jeden Kilometer über die ersten ${preise.fahrtAbKm} hinaus`,
    'Treffpunkte: im Raum in Bremgarten, unterwegs oder zu Hause',
  ]],
  ...(oeffentlich('/tanz/') ? [['Tanzen an Heilpädagogischen Schulen', [
    'Hip-Hop und Bewegung für Kinder und Jugendliche an Heilpädagogischen Schulen',
    `Lektion, ${preise.tanzMinuten} Minuten, für die ganze Gruppe: ${franken(preise.tanzLektion)}`,
    'Gruppe von 6 bis 20 Kindern, in der Turnhalle oder im Spiegelraum der Schule, Lehrpersonen sind dabei',
    'Buchbar für einen Monat, drei oder sechs Monate, ein Jahr (je einmal pro Woche) oder eine Projektwoche',
  ]]] : []),
  ['Zeiten', zeitenZeilen.map((z) => `${z.tage}: ${z.text}`)],
  ['Sprachen', ['Begleitung auf Deutsch und Italienisch']],
  ['Häufige Fragen', start.paare.paare.flatMap((p) => [`Kind: ${p.du.frage} ${p.du.antwort}`, `Eltern: ${p.sie.frage} ${p.sie.antwort}`])],
]);
