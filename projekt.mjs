// Die eine Stelle für alles, was dieses Projekt von einem anderen unterscheidet.
// Bau, Sitemap, llms.txt und alle Prüfungen lesen hier. In den Prüfungen selbst steht kein Projektname.
export const projekt = {
  // Endgültige Adresse mit https, ohne Schrägstrich am Schluss, in der Schreibweise, unter der die
  // bisherige Seite in der Suche steht (mit oder ohne www). Solange sie fehlt, bricht ein Bau für «live» ab.
  // brückenwerk.ch in der Schreibweise, die Browser und Suchmaschinen für Umlaut-Domains verwenden.
  hauptadresse: 'https://www.xn--brckenwerk-beb.ch',

  // Adresse der Vorschau, solange keine Variable SITE_ADRESSE gesetzt ist.
  testadresse: 'https://nbrivio.github.io',

  // Bestätigung für Google Search Console und Bing Webmaster Tools. Bevorzugt ist die Bestätigung über DNS
  // bei Hostpoint (docs/search-console.md), dann bleiben beide Felder leer. Wer stattdessen das Meta-Tag wählt,
  // trägt hier nur den Code ein (ohne Anführungszeichen). Das Tag erscheint dann nur auf der richtigen Adresse.
  suchdienste: { google: '', bing: '' },

  // Vorsatz der Farbtoken in src/stile/tokens.css (--bw-papier).
  tokenVorsatz: 'bw',

  // Der volle Name ist für einen Seitentitel zu lang, die Suche schneidet nach rund 60 Zeichen ab.
  titelMarke: 'Brückenwerk',

  sprachen: ['de-CH', 'it-CH'],

  // Der Datenschutz behält die Adresse der bisherigen Seite.
  pflichtseiten: ['/impressum/', '/neue-seite/'],

  // Ladezeit: Startseite und die Seite mit den meisten Bildern.
  messen: ['/', '/galerie-5/'],

  // Adressen der bisherigen Seite, Quelle: ihre sitemap.xml vom 29. Nov. 26, dazu der Warenkorb aus ihrem Kopf.
  // Alle Seiten behalten ihre Adresse, damit die Sichtbarkeit bei Google erhalten bleibt (Entscheid 48).
  umzug: {
    // Nur die zwei Adressen ohne eigene Seite: /home ist die Startseite doppelt, /cart der leere Warenkorb.
    weiterleitungen: { '/home': '/', '/cart': '/' },
    // Übergangsziele. Die Umstellungsprüfung lässt sie auf der richtigen Adresse nicht durch.
    vorlaeufig: [],
    // Jede davon muss auf eine bestehende Seite führen.
    bisherigeAdressen: ['/', '/home', '/about', '/services', '/arbeit-und-vorgehensweise', '/galerie-5', '/contact', '/impressum', '/neue-seite', '/cart'],
  },

  // Schreibweisen, die im sichtbaren Text nicht vorkommen dürfen: [Muster, Hinweis].
  schreibweisen: [
    ['Brueckenwerk|Brücken-Werk|Brückenwerk Kinder und Jugend', 'Marke falsch geschrieben, richtig ist «Brückenwerk Kinder & Jugend»'],
  ],

  // Jede öffentliche Seite: Adresse, Name, ein Satz für Assistenten und die Dateien, aus denen sie entsteht.
  // Aus den Dateien rechnet die Sitemap das Datum der letzten inhaltlichen Änderung.
  // Eine Seite, die hier fehlt, lässt das Seiten-Gate nicht durch.
  seiten: [
    { pfad: '/', name: 'Startseite', kurz: 'Wer Luana Keiser ist, wo sie begleitet und wie das Kennenlernen abläuft.', quellen: ['inhalt/start.json', 'inhalt/betrieb.json', 'src/components/Startseite.astro'] },
    { pfad: '/about/', name: 'Über mich', kurz: 'Luana Keiser als Person und Sozialpädagogin.', quellen: ['inhalt/seiten/ueber-mich.md', 'inhalt/werdegang.json'] },
    { pfad: '/services/', name: 'Angebot', kurz: 'Kennenlerngespräch, Sitzungen, Treffpunkte, Preise und Fahrkosten.', quellen: ['inhalt/seiten/angebot.md', 'inhalt/betrieb.json'] },
    { pfad: '/arbeit-und-vorgehensweise/', name: 'Arbeit und Vorgehensweise', kurz: 'Rolle, Arbeitsfelder, Zusammenarbeit mit Fachpersonen und Berufskodex.', quellen: ['inhalt/seiten/arbeitsweise.md'] },
    { pfad: '/tanz/', name: 'Tanzen an Schulen', kurz: 'Hip-Hop und Bewegung für Kinder und Jugendliche an Heilpädagogischen Schulen: Buchungsarten, Preis und Rahmen.', quellen: ['inhalt/seiten/tanz.md', 'inhalt/betrieb.json', 'src/pages/tanz.astro'] },
    { pfad: '/galerie-5/', name: 'Räumlichkeiten', kurz: 'Der Raum in der Altstadt von Bremgarten und der Weg dorthin.', quellen: ['inhalt/seiten/raum.md', 'inhalt/betrieb.json'] },
    { pfad: '/contact/', name: 'Kontakt', kurz: 'Telefon, E-Mail, Zeiten und Adresse.', quellen: ['inhalt/seiten/kontakt.md', 'inhalt/betrieb.json'] },
    { pfad: '/impressum/', name: 'Impressum', kurz: 'Wer für diese Website verantwortlich ist.', quellen: ['inhalt/seiten/impressum.md', 'inhalt/betrieb.json'] },
    { pfad: '/neue-seite/', name: 'Datenschutz', kurz: 'Welche Daten beim Besuch der Website anfallen.', quellen: ['inhalt/seiten/datenschutz.md', 'inhalt/betrieb.json'] },
    { pfad: '/einfach/', name: 'Einfach erklärt', kurz: 'Wer Luana ist und was sie macht, in einfacher Sprache.', quellen: ['inhalt/seiten/einfach.md'] },
    { pfad: '/it/', name: 'Pagina iniziale', kurz: 'Chi è Luana Keiser e come si svolge il primo incontro, in italiano.', quellen: ['inhalt/start-it.json', 'inhalt/betrieb.json', 'src/components/Startseite.astro'] },
    { pfad: '/it/offerta/', name: 'Offerta', kurz: 'Primo incontro, sedute, luoghi d’incontro e prezzi, in italiano.', quellen: ['inhalt/seiten/it-offerta.md', 'inhalt/betrieb.json'] },
    { pfad: '/it/contatto/', name: 'Contatto', kurz: 'Telefono, e-mail, orari e indirizzo, in italiano.', quellen: ['inhalt/seiten/it-contatto.md', 'inhalt/betrieb.json'] },
  ],
};
