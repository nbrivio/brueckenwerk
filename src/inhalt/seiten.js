import { getEntry, render } from 'astro:content';
import { istLive } from './stufe.js';

/** Eine Seite aus inhalt/seiten/. Auf der richtigen Adresse bricht der Bau ab, solange sie ein Entwurf ist. */
export async function seite(id) {
  const eintrag = await getEntry('seiten', id);
  if (!eintrag) throw new Error(`inhalt/seiten/${id}.md fehlt`);
  if (istLive && !eintrag.data.freigegeben) throw new Error(`inhalt/seiten/${id}.md ist noch nicht freigegeben`);
  const { Content } = await render(eintrag);
  return { ...eintrag.data, Content };
}

/** Ein Datum wird «29. November 2026». */
export function datum(tag) {
  return new Intl.DateTimeFormat('de-CH', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(tag);
}
