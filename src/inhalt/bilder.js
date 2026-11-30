// Bilder liegen unter src/assets/bilder/ und werden über ihren Namen gefunden.
// Fehlt die Datei, zeigt die Seite an der Stelle einen ruhigen Bogen. Der Alt-Text ist Pflicht.
import alt from '../../inhalt/bilder.json';

const dateien = import.meta.glob('../assets/bilder/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
const nachName = Object.fromEntries(Object.entries(dateien).map(([pfad, bild]) => [pfad.split('/').pop().replace(/\.\w+$/, ''), bild]));

export function bild(name) {
  if (!alt[name] || alt[name].length < 12) throw new Error(`inhalt/bilder.json: Alt-Text für «${name}» fehlt oder ist zu kurz`);
  return { quelle: nachName[name] ?? null, alt: alt[name] };
}
