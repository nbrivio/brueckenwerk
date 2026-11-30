import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Je Seite eine Datei: oben die Angaben, darunter der Text.
// Solange «freigegeben» auf false steht, ist die Seite ein Entwurf: Auf der Testadresse trägt sie
// einen sichtbaren Vermerk, ein Bau für die richtige Adresse schlägt fehl.
const seiten = defineCollection({
  loader: glob({ pattern: '*.md', base: './inhalt/seiten' }),
  schema: z.object({
    // Titel für Suche und Lesezeichen. Der Name der Marke wird angehängt.
    seitentitel: z.string().min(8).max(60),
    // Beschreibung für Suche und geteilte Links.
    beschreibung: z.string().min(20).max(160),
    // Sichtbare Überschrift der Seite.
    titel: z.string().min(1).max(70).refine((t) => !/\.$/.test(t), 'Titel enden ohne Punkt.'),
    // Ein bis zwei Sätze unter dem Titel.
    lead: z.string().min(10).max(220).optional(),
    // Stand des Textes als JJJJ-MM-TT, für Rechtstexte.
    stand: z.coerce.date().optional(),
    freigegeben: z.boolean(),
  }),
});

export const collections = { seiten };
