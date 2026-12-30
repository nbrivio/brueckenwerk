# Brückenwerk Kinder & Jugend

Die Website von Brückenwerk Kinder & Jugend, Luana Keiser, Bremgarten: statisch gebaut mit Astro, ausgeliefert über GitHub Pages. Stand: erster Entwurf zur Ansicht, alle Seiten gebaut, Texte noch nicht freigegeben.

## Arbeiten

Voraussetzung ist Node in der Version aus `.nvmrc`.

```sh
npm ci            # Abhängigkeiten nach Sperrdatei
npm run dev       # Vorschau unter http://localhost:4321
npm run pruefen   # bauen und alle Prüfungen laufen lassen
```

`npm run pruefen` braucht ein installiertes Google Chrome.

## Inhalte ändern

Alles, was sich ändert, liegt unter `inhalt/`, getrennt vom Code. Eine Änderung ist eine geänderte Datei und ein Push auf `main`.

| Datei | Inhalt |
| --- | --- |
| `inhalt/betrieb.json` | Name, Person, Ort, Kontakt, Zeiten und Preise. Fuss, `llms.txt` und strukturierte Daten lesen hier. Was nicht bestätigt ist, bleibt `null` und erscheint nirgends |
| `inhalt/start.json` | Alle Texte der Startseite |
| `inhalt/seiten/` | Je Unterseite eine Datei: oben Titel, Einstieg und Beschreibung für die Suche, darunter der Text |
| `inhalt/bilder.json` | Alt-Text je Bild. Die Bilder selbst liegen in `src/assets/bilder/` |
| `inhalt/hinweis.json` | Band für Ferien und Abwesenheiten: `text`, `von`, `bis` (Datum als JJJJ-MM-TT). Ausserhalb des Zeitraums verschwindet es von selbst. Höchstens 88 Zeichen |

Der Bau prüft die Angaben und bricht ab, wenn ein Pflichtfeld fehlt oder ein Datum nicht stimmt.

### Entwurf und Freigabe

Jede Seite und die Startseite tragen `freigegeben`. Solange dort `false` steht, ist sie ein Entwurf: Auf der Testadresse zeigt sie einen Vermerk. Auf der richtigen Adresse wird sie zurückgehalten (`kern/freigabe.js`): nicht ausgeliefert, nicht im Menü, nicht in Sitemap, `llms.txt` und Sprachverweisen, auch die Verweise darauf fallen weg. Steht `freigegeben` auf `true`, erscheint sie beim nächsten Bau von selbst. Nur die deutsche Startseite lässt sich nicht zurückhalten: Ist sie nicht freigegeben, bricht der Bau für `live` ab. Dasselbe gilt für fehlende Kontaktangaben in `inhalt/betrieb.json`.

## Eine neue Seite

1. Text als `inhalt/seiten/<name>.md` anlegen.
2. Seite als `src/pages/<name>.astro` anlegen, nach dem Muster von `arbeitsweise.astro`.
3. In `projekt.mjs` unter `seiten` eintragen. Sitemap, `llms.txt` und die Prüfungen lesen dort.
4. Ersetzt sie eine Adresse der bisherigen Seite: Ziel in `projekt.mjs` unter `umzug` setzen und die Adresse aus `vorlaeufig` streichen.

## Aufbau

```
projekt.mjs      Hauptadresse, Schreibweise der Marke, Liste der Seiten, Weiterleitungen
kern/            Gemeinsamer Unterbau: Bau, Kopfangaben, Sitemap, Prüfungen. Nicht von Hand ändern
inhalt/          Inhalte (siehe oben)
src/stile/       Token und Grundstile
src/layouts/     Seitengerüst, Angaben zum Betrieb für die strukturierten Daten
src/components/  Kopf, Fuss, Hinweisband, Unterseite, Bogenbild
src/pages/       Seiten, robots.txt, llms.txt
src/inhalt/      Einlesen und Prüfen der Inhalte
pruefungen/      Farbpaare, Ausnahmen und eigene Prüfungen nur für diese Seite
werkzeuge/       Hilfen, die nur bei Bedarf laufen
docs/            Stand, Entscheide, offene Punkte, Herkunft des Unterbaus
```

Die Seite `/grundlagen/` zeigt Farben und Schrift zur Abnahme. Sie ist nicht verlinkt und für Suchmaschinen gesperrt.

## Prüfungen

| Befehl | Prüft |
| --- | --- |
| `pruefen:kern` | Der gemeinsame Unterbau ist unverändert |
| `pruefen:html` | Gültiges HTML |
| `pruefen:gate` | Kopfangaben, eine `h1`, Überschriftenfolge, Alt-Texte, Bildmasse, tote Verweise, Schreibweise, strukturierte Daten, Sitemap |
| `pruefen:umstellung` | Jede Adresse der bisherigen Seite kommt an. Auf der richtigen Adresse zeigt alles auf die Hauptadresse |
| `pruefen:kontrast` | Farbpaare aus `pruefungen/kontrast.json` gegen ihre Schwelle |
| `pruefen:vermerke` | Dateien, gebaute Seite und Commit-Texte auf Werkzeug-Vermerke |
| `pruefen:abhaengigkeiten` | Bekannte Sicherheitslücken, mit begründeten und befristeten Ausnahmen |
| `pruefen:browser` | Fünf Bildschirmbreiten in Chrome: kein Überlauf, keine Fehler, keine Abrufe nach aussen, WCAG 2.2 AA, Tastatur und Fokus. Dazu jede Seite ohne JavaScript |
| `pruefen:ladezeit` | Startseite und Räumlichkeiten wie auf einem mittleren Handy: grösstes Element unter 2,5 s, Layoutsprung unter 0,1, Gewicht unter 1 MB |

Hausregeln im Gate: kein ß, keine Gedankenstriche und keine Bindestriche an ihrer Stelle, Guillemets statt gerader Anführungszeichen, keine Floskeln, keine austauschbaren Knopfbeschriftungen, Titel ohne Punkt am Schluss, die Marke immer als «Brückenwerk Kinder & Jugend». Nur im Seitentitel für die Suche steht kurz «Brückenwerk», damit er unter 60 Zeichen bleibt.

### Gemeinsamer Unterbau

`kern/`, der Ablauf unter `.github/` und die Werkzeugversionen stammen aus einer gemeinsamen Basis für mehrere Websites. `kern/stand.json` hält Fassung und Prüfsummen fest. Eine Änderung gehört zuerst in die Basis und kommt von dort hierher, sonst scheitert `pruefen:kern`.

## Veröffentlichung

Jeder Push auf `main` baut, prüft und veröffentlicht (`.github/workflows/seite.yml`). Schlägt eine Prüfung fehl, bleibt die bisherige Fassung online. Ein täglicher Neubau hält das Hinweisband aktuell. Scheitert er, erscheint im Repository die Meldung «Täglicher Neubau gescheitert». Sie schliesst sich, sobald er wieder läuft.

Einmalig in den Einstellungen des Repositorys:

1. **Pages**: unter «Build and deployment» als Quelle «GitHub Actions» wählen.
2. **Branches**: `main` schützen, Änderungen nur über Pull Request mit bestandener Prüfung «Bauen und prüfen».
3. **Security**: Dependabot-Meldungen und Sicherheitsupdates einschalten.

Eine Variable (Settings, Secrets and variables, Actions, Variables) schaltet auf die richtige Adresse. Ohne sie läuft die Testadresse.

| Variable | Testadresse (Voreinstellung) | Nach dem Umzug |
| --- | --- | --- |
| `SITE_STUFE` | `test` | `live`: Hauptadresse aus `projekt.mjs`, kein Unterpfad, Suchmaschinen zugelassen |
| `SITE_TROCKENLAUF` | leer: jeder Push baut und prüft zusätzlich so, wie die Seite auf der richtigen Adresse laufen wird | `aus` schaltet das ab |

`SITE_ADRESSE` und `SITE_PFAD` gelten nur für die Testadresse und braucht es im Normalfall nicht.

In der Stufe `test` sperren `robots.txt` und die Seiten selbst alle Suchmaschinen. Den Umzug beschreibt `docs/umstellung.md`.

## Sicherheit und Datenschutz

- Keine Tracker, keine fremden Skripte, keine fremden Schriften, keine Cookies, kein Formular. Die Seite überträgt nichts.
- Content Security Policy als Meta-Angabe mit Prüfsummen, Grundregel `default-src 'none'`. GitHub Pages erlaubt keine eigenen Server-Kopfzeilen.
- Das Repository ist öffentlich. Briefings, Bildoriginale und Arbeitsunterlagen bleiben lokal, siehe `.gitignore`.
- Abhängigkeiten mit festen Versionen und Sperrdatei, Einrichtung ohne Installationsskripte, wöchentliche Aktualisierungsvorschläge.
- Workflow-Schritte sind auf Commit-Kennungen festgelegt, Rechte je Job auf das Nötige beschränkt.
- Keine Schlüssel oder Passwörter im Repository.
