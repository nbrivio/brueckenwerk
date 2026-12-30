// Sprachen der Seite. Deutsch ist die Hauptsprache, Italienisch gibt es für die Seiten, die Familien zuerst brauchen.
// Jede italienische Seite hat ein deutsches Gegenstück. Daraus entstehen die Sprachverweise für die Suche.
import { pfad } from '../../kern/pfad.js';
import { oeffentlich } from '../../kern/freigabe.js';

export const gegenstuecke = [
  ['/', '/it/'],
  ['/services/', '/it/offerta/'],
  ['/contact/', '/it/contatto/'],
];

export const sprachcode = { de: 'de-CH', it: 'it-CH' };

/** Deutsches und italienisches Gegenstück einer Adresse, falls es beide gibt. Ohne Unterpfad. */
export function fassungen(adresse) {
  const paar = gegenstuecke.filter(([de, it]) => oeffentlich(de) && oeffentlich(it)).find(([de, it]) => pfad(de) === adresse || pfad(it) === adresse);
  return paar ? { de: paar[0], it: paar[1] } : null;
}

/** Feste Wörter der Oberfläche. */
export const woerter = {
  de: {
    sprung: 'Zum Inhalt springen',
    zurStart: ', zur Startseite',
    menueAuf: 'Menü öffnen',
    menueZu: 'Menü schliessen',
    menue: 'Menü',
    seiten: 'Seiten',
    ohneMenue: 'Seiten ohne Menü',
    anrufen: 'Luana anrufen',
    beruf: 'Sozialpädagogin in Bremgarten',
    extern: 'externe Seite',
    instagram: 'Brückenwerk auf Instagram',
    andereSprache: { text: 'Italiano', lang: 'it' },
    einfach: 'Einfache Sprache',
    kontakt: 'Kontakt',
    raum: 'Raum',
    zeiten: 'Zeiten',
    impressum: 'Impressum',
    datenschutz: 'Datenschutz',
    fussZeile: 'Sozialpädagogin',
    weiter: 'Wie ich arbeite',
    fuer: ['Für dich', 'Für Erwachsene'],
    themaWaehlen: 'Thema wählen',
    orte: ['im Alltag', 'in der Schule', 'in der Familie'],
    und: 'und',
    stimmeZusatz: '',
    sprachfrage: { text: 'Parliamo in italiano?', lang: 'it', ziel: '/it/' },
    abschluss: (preis) => `Zum ersten Gespräch bringst du eine Person mit, der du vertraust. Es kostet ${preis}.`,
  },
  it: {
    sprung: 'Vai al contenuto',
    zurStart: ', alla pagina iniziale',
    menueAuf: 'Apri il menu',
    menueZu: 'Chiudi il menu',
    menue: 'Menu',
    seiten: 'Pagine',
    ohneMenue: 'Pagine senza menu',
    anrufen: 'Chiama Luana',
    beruf: 'Educatrice sociale a Bremgarten',
    extern: 'sito esterno',
    instagram: 'Brückenwerk su Instagram',
    andereSprache: { text: 'Deutsch', lang: 'de' },
    einfach: null,
    kontakt: 'Contatto',
    raum: 'Sala',
    zeiten: 'Orari',
    impressum: 'Impressum',
    datenschutz: 'Protezione dei dati',
    fussZeile: 'educatrice sociale',
    weiter: 'Come lavoro',
    fuer: ['Per te', 'Per gli adulti'],
    themaWaehlen: 'Scegli il tema',
    orte: ['nel quotidiano', 'a scuola', 'in famiglia'],
    und: 'e',
    stimmeZusatz: ' (in tedesco)',
    sprachfrage: { text: 'Sprechen wir Deutsch?', lang: 'de', ziel: '/' },
    abschluss: (preis) => `Al primo incontro porti una persona di cui ti fidi. Costa ${preis}.`,
  },
};

/** Menü je Sprache. Auf Italienisch führen die Seiten ohne Übersetzung zur deutschen Fassung. */
export const menue = {
  de: [
    ['Start', '/'],
    ['Über mich', '/about/'],
    ['Angebot', '/services/'],
    ['Arbeitsweise', '/arbeit-und-vorgehensweise/'],
    ['Tanzen an Schulen', '/tanz/'],
    ['Raum', '/galerie-5/'],
    ['Kontakt', '/contact/'],
  ],
  it: [
    ['Inizio', '/it/'],
    ['Offerta', '/it/offerta/'],
    ['Contatto', '/it/contatto/'],
  ],
};

/** Zeiten auf Italienisch, aus den deutschen Zeilen. */
const tageIt = { 'Dienstag, Mittwoch und Freitag': 'martedì, mercoledì e venerdì', 'Montag und Donnerstag': 'lunedì e giovedì' };
export const zeitenIt = (zeilen) =>
  zeilen.map((z) => ({
    tage: tageIt[z.tage] ?? z.tage,
    text: z.text === 'nach Vereinbarung' ? 'su appuntamento' : `dalle ${z.text.replace(' Uhr', '').replaceAll(' bis ', ' alle ').replace(' und ', ' e dalle ')}`,
  }));
