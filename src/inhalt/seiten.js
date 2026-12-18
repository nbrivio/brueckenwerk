import { getEntry, render } from 'astro:content';

/** Eine Seite aus inhalt/seiten/. Ob sie als Entwurf erscheint oder zurückgehalten wird, steht in freigabe.js. */
export async function seite(id) {
  const eintrag = await getEntry('seiten', id);
  if (!eintrag) throw new Error(`inhalt/seiten/${id}.md fehlt`);
  const { Content } = await render(eintrag);
  return { ...eintrag.data, Content };
}

/** Ein Datum wird «29. November 2026». */
export function datum(tag) {
  return new Intl.DateTimeFormat('de-CH', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(tag);
}
