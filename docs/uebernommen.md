# Herkunft des Unterbaus

Stand: 29. Nov. 26. Brückenwerk ist nach Apérozauber und Sie&Er die dritte Seite auf demselben Unterbau. Übernommen ist, was sich dort bewährt hat. Nicht übernommen ist alles, was eine Marke ausmacht.

## Übernommen

| Bereich | Was | Wo |
| --- | --- | --- |
| Strategie | Zuerst die bisherige Seite aufnehmen, dann bauen. Jede alte Adresse hat ein Ziel, bevor die Domain umzieht | `projekt.mjs`, `kern/pruefungen/umstellung.mjs` |
| Strategie | Entscheide mit Datum und Begründung, offene Punkte mit Vorschlag und Zuständigkeit | `docs/` |
| Strategie | Entwurf und Freigabe: Nichts geht live, was nicht abgenommen ist. Der Bau setzt das durch, nicht die Erinnerung | `freigegeben` in `inhalt/seiten/` |
| Architektur | Astro statisch, GitHub Pages, kein Server, kein CMS. Inhalte als geprüfte Dateien, getrennt vom Code | `inhalt/`, `src/inhalt/` |
| Architektur | Eine Quelle für Name, Ort und Kontakt. Fuss, strukturierte Daten und `llms.txt` können sich nicht widersprechen | `inhalt/betrieb.json` |
| Architektur | Testadresse und richtige Adresse aus derselben Quelle, gesteuert über Variablen | `kern/astro.mjs` |
| Architektur | Zeitgesteuertes Hinweisband mit täglichem Neubau: Ferien erscheinen und verschwinden von selbst | `inhalt/hinweis.json` |
| SEO | Vollständige Kopfangaben, ein Block strukturierte Daten mit festen Kennungen, Brotkrumen | `src/layouts/Seite.astro` |
| SEO | Sitemap ohne `priority` und `changefreq`, Änderungsdatum aus der Versionsgeschichte statt vom Bautag | `kern/astro.mjs` |
| SEO | Testadresse für Suchmaschinen doppelt gesperrt, alter Sitemap-Pfad bleibt erreichbar | `src/pages/robots.txt.js` |
| SEO | Hauptadresse in der Schreibweise, unter der die alte Seite in der Suche steht | `projekt.mjs` |
| GEO | `llms.txt` aus denselben Quellen wie die Seiten. Inhalt steht als Text im Quelltext, lesbar ohne JavaScript | `src/pages/llms.txt.js` |
| GEO | Person mit Beruf als eigener Eintrag in den strukturierten Daten: Wer dahintersteht, ist maschinenlesbar | `src/layouts/Seite.astro` |
| Sicherheit | Content Security Policy mit `default-src 'none'`, keine Abrufe nach aussen, vom Browser-Durchlauf bei jedem Push bewiesen | `kern/astro.mjs`, `kern/pruefungen/browser.mjs` |
| Sicherheit | Feste Versionen, Einrichtung ohne Installationsskripte, Aktionen auf Commit-Kennungen, Rechte je Job, Prüfung auf bekannte Lücken mit befristeten Ausnahmen | `.github/`, `kern/pruefungen/abhaengigkeiten.mjs` |
| Sicherheit | Öffentliches Repository: Rohmaterial und Briefings bleiben lokal | `.gitignore` |
| UX, UI | Ruhige Fassung als Grundzustand: Bewegung schaltet ein Skript ein, nie umgekehrt. Ohne Skript und bei reduzierter Bewegung steht alles da | Regel für die Gestaltungsphase, `kern/pruefungen/browser.mjs` prüft es |
| UX, UI | Ein Rand und eine Breite für Kopf, Titel, Text und Fuss. Skala und Abstände als Token | `src/stile/tokens.css` |
| UX, UI | Arbeitsseite `/grundlagen/` zur Abnahme von Farben und Schrift | `src/pages/grundlagen.astro` |
| UX, UI | Kontakt mit einem Griff: Telefon und Mail als antippbare Verweise auf jeder Seite | `src/components/Fuss.astro` |
| Zugänglichkeit | WCAG 2.2 AA auf fünf Breiten bei jedem Push, Tastaturdurchlauf mit sichtbarem Fokus, Ziele ab 24 Pixel, Kontrast 7:1 für Fliesstext | `kern/pruefungen/browser.mjs`, `pruefungen/kontrast.json` |
| Zugänglichkeit | Sprunglink, Landmarken, genau eine `h1`, keine übersprungene Ebene, Alt-Text und feste Masse an jedem Bild | `kern/pruefungen/gate.mjs` |
| Sprache | Hausregeln als Prüfung: kein ß, keine Gedankenstriche, Guillemets, Titel ohne Punkt, eine Schreibweise der Marke | `kern/pruefungen/gate.mjs`, `projekt.mjs` |
| Betrieb | Ein Befehl prüft alles. Schlägt etwas fehl, bleibt die bisherige Fassung online | `npm run pruefen`, `.github/workflows/seite.yml` |
| Betrieb | Ladezeit als Grenze, nicht als Hoffnung: grösstes Element, Layoutsprung, Gewicht | `kern/pruefungen/ladezeit.mjs` |

## Besser als bei den Vorgängern

- **Eine Projektdatei.** Hauptadresse, Schreibweise der Marke und Seitenliste standen bisher verteilt in Bau, Workflow und drei Prüfungen. Jetzt stehen sie in `projekt.mjs`, und in den Prüfungen steht kein Projektname mehr. Das nächste Projekt übernimmt den Unterbau unverändert, heute als `kern/`.
- **Seitenliste als Pflicht.** Eine Seite, die in `projekt.mjs` fehlt, lässt das Gate nicht durch. Damit fehlt sie nie in Sitemap, `llms.txt` oder beim Änderungsdatum.
- **Fehlende Angaben statt erfundener.** Kontaktfelder dürfen leer sein und erscheinen dann nirgends. Für «live» sind sie Pflicht.
- **Sichtbarer Entwurfsvermerk** auf der Testadresse, damit bei einer Abnahme niemand einen Entwurf für abgenommen hält.
- **Trockenlauf mit Schalter.** Er ist von Anfang an im Workflow und wird mit einer Variable eingeschaltet, sobald Hauptadresse und Freigaben stehen.
- **Änderungsdatum auch vor dem ersten Commit**, aus dem Datum der Dateien.
- **Vorläufige Weiterleitungen von Tag eins.** Alle Adressen der bisherigen Seite kommen schon im Rohbau an. Was noch kein eigenes Ziel hat, ist markiert und hält den Livegang auf.

## Bewusst nicht übernommen

Schriften, Farben, Bildsprache, Texte und Tonalität. Dazu alle Bausteine, die zu einer der beiden Marken gehören: Siegel, Handschrift und der Gruss, der sich selbst schreibt, Bilderstapel und Collage, die Blase und das Bestellfenster, der gezeichnete Lageplan, der Kopf, der beim Scrollen weicht, das Menü über den ganzen Schirm, der Live-Status der Öffnungszeiten, Themenseiten je Anlass. Der Rohbau ist darum farblos und setzt keine Schrift.

Ebenfalls nicht übernommen: die Anfrage über Formular und Datenbank von Apérozauber. Sie liegt dort getrennt vom Layout und lässt sich später einsetzen, falls ein Formular gewünscht ist (siehe offene Entscheide, Nr. 3).
