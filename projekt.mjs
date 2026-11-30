// Die eine Stelle für alles, was dieses Projekt von einem anderen unterscheidet.
// Bau, Sitemap, llms.txt und alle Prüfungen lesen hier. In den Prüfungen selbst steht kein Projektname.
export const projekt = {
  // Endgültige Adresse mit https, ohne Schrägstrich am Schluss, in der Schreibweise, unter der die
  // bisherige Seite in der Suche steht (mit oder ohne www). Solange sie fehlt, bricht ein Bau für «live» ab.
  // brückenwerk.ch in der Schreibweise, die Browser und Suchmaschinen für Umlaut-Domains verwenden.
  hauptadresse: 'https://www.xn--brckenwerk-beb.ch',

  // Adresse der Vorschau, solange keine Variable SITE_ADRESSE gesetzt ist.
  testadresse: 'https://nbrivio.github.io',

  // Vorsatz der Farbtoken in src/stile/tokens.css (--bw-papier).
  tokenVorsatz: 'bw',

  // Schreibweisen, die im sichtbaren Text nicht vorkommen dürfen: [Muster, Hinweis].
  schreibweisen: [
    ['Brueckenwerk|Brücken-Werk|Brückenwerk Kinder und Jugend', 'Marke falsch geschrieben, richtig ist «Brückenwerk Kinder & Jugend»'],
  ],

  // Jede öffentliche Seite: Adresse, Name, ein Satz für Assistenten und die Dateien, aus denen sie entsteht.
  // Aus den Dateien rechnet die Sitemap das Datum der letzten inhaltlichen Änderung.
  // Eine Seite, die hier fehlt, lässt das Seiten-Gate nicht durch.
  seiten: [
    { pfad: '/', name: 'Startseite', kurz: 'Wer Luana Keiser ist, wo sie begleitet und wie das Kennenlernen abläuft.', quellen: ['inhalt/start.json', 'inhalt/betrieb.json', 'src/pages/index.astro'] },
    { pfad: '/ueber-mich/', name: 'Über mich', kurz: 'Luana Keiser als Person und Sozialpädagogin.', quellen: ['inhalt/seiten/ueber-mich.md'] },
    { pfad: '/angebot/', name: 'Angebot', kurz: 'Kennenlerngespräch, Sitzungen, Treffpunkte, Preise und Fahrkosten.', quellen: ['inhalt/seiten/angebot.md', 'inhalt/betrieb.json'] },
    { pfad: '/arbeitsweise/', name: 'Arbeitsweise', kurz: 'Rolle, Arbeitsfelder, Zusammenarbeit mit Fachpersonen und Berufskodex.', quellen: ['inhalt/seiten/arbeitsweise.md'] },
    { pfad: '/raum/', name: 'Raum', kurz: 'Der Raum in der Altstadt von Bremgarten und der Weg dorthin.', quellen: ['inhalt/seiten/raum.md', 'inhalt/betrieb.json'] },
    { pfad: '/kontakt/', name: 'Kontakt', kurz: 'Telefon, E-Mail, Zeiten und Adresse.', quellen: ['inhalt/seiten/kontakt.md', 'inhalt/betrieb.json'] },
    { pfad: '/impressum/', name: 'Impressum', kurz: 'Wer für diese Website verantwortlich ist.', quellen: ['inhalt/seiten/impressum.md', 'inhalt/betrieb.json'] },
    { pfad: '/datenschutz/', name: 'Datenschutz', kurz: 'Welche Daten beim Besuch der Website anfallen.', quellen: ['inhalt/seiten/datenschutz.md', 'inhalt/betrieb.json'] },
  ],
};
