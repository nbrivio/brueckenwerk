import { z } from 'astro/zod';
import roh from '../../inhalt/start.json';
import rohIt from '../../inhalt/start-it.json';
import { istLive } from './stufe.js';

// Texte der Startseite. Die Grenzen hier sind die Grenzen der Gestaltung: Was länger ist, sprengt das Kapitel.
const titel = z.string().min(1).max(60).refine((t) => !/\.$/.test(t), 'Titel enden ohne Punkt.');
const stimme = z.object({ frage: z.string().min(5).max(40), antwort: z.string().min(20).max(220) });
const knopf = z.string().min(3).max(30);

const schema = z.object({
  // Solange hier false steht, ist die Startseite ein Entwurf.
  freigegeben: z.boolean(),
  seitentitel: z.string().min(10).max(60),
  beschreibung: z.string().min(50).max(160),
  // Der Auftakt ist ruhig: ein Satz, der sagt, wofür Brückenwerk da ist, und Luanas Bild im Bogen.
  auftakt: z.object({
    etikett: z.string().min(1).max(60),
    titel,
    lead: z.string().min(20).max(180),
    knopf,
    // Beschriftung der zwei äusseren Bögen der Brücke.
    links: z.string().min(5).max(32),
    rechts: z.string().min(5).max(32),
  }),
  // Haltung und Ansatz, wie auf der bisherigen Startseite.
  haltung: z.object({ titel, text: z.array(z.string().min(10).max(200)).min(1).max(3) }),
  person: z.object({ titel, dinge: z.array(z.string().min(10).max(110)).min(3).max(6), zitat: z.string().min(5).max(80), knopf }),
  // Eine Frage, zwei Antworten: links das Kind, rechts die Erwachsenen. Das erste Paar steht im Auftakt.
  paare: z.object({
    titel,
    einleitung: z.string().min(20).max(140),
    du: z.string().min(2).max(20),
    sie: z.string().min(2).max(20),
    paare: z.array(z.object({ id: z.string().regex(/^[a-z]+$/), thema: z.string().min(3).max(14), du: stimme, sie: stimme })).min(2).max(6),
  }),
  treffen: z.object({ titel, text: z.string().min(5).max(80), orte: z.array(z.string().min(3).max(40)).min(2).max(4), knopf }),
  anfang: z.object({ titel, text: z.array(z.string().min(5).max(240)).min(1).max(2), ruf: z.string().min(3).max(30), knopf }),
  // Hinweis auf das Tanzangebot für Schulen. Nur auf Deutsch, solange die Seite nur deutsch ist.
  tanz: z.object({ etikett: z.string().min(3).max(40), titel, text: z.string().min(20).max(180), knopf }).optional(),
});

export const start = schema.parse(roh);
// Italienische Fassung. Luana prüft die Texte selbst.
export const startIt = schema.parse(rohIt);

// Die deutsche Startseite lässt sich nicht zurückhalten. Die italienische schon, siehe freigabe.js.
if (istLive && !start.freigegeben) {
  throw new Error('Die Texte der Startseite sind noch nicht freigegeben (inhalt/start.json).');
}
