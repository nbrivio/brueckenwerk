import { z } from 'astro/zod';
import roh from '../../inhalt/werdegang.json';

// Ausbildung und Berufserfahrung, neuste Station zuerst. «Über mich» und die strukturierten Daten lesen hier.
const schema = z.object({
  abschluss: z.string().min(5),
  stationen: z.array(z.object({ jahre: z.string().regex(/^(seit \d{4}|\d{4} bis \d{4})$/, 'Jahre als «2019 bis 2023» oder «seit 2025»'), was: z.string().min(3).max(50), wo: z.string().min(3).max(70) })).min(1),
});

export const werdegang = schema.parse(roh);
