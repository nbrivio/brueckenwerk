# Suchmaschinen und Assistenten: Ablauf beim Domainwechsel

Stand: 2. Dez. 26. Die Seite ist dafür vorbereitet. Was hier steht, geschieht erst, wenn die Domain bei Hostpoint auf GitHub Pages zeigt.

## Was die Seite schon mitbringt

- Auf der richtigen Adresse: `index, follow` auf allen öffentlichen Seiten, auf der Testadresse überall gesperrt.
- `robots.txt` mit Verweis auf `/sitemap-index.xml`. Alle Crawler sind zugelassen, auch die von Suchassistenten.
- Sitemap mit allen 12 öffentlichen Seiten und ehrlichem Änderungsdatum. Die alte Adresse `/sitemap.xml` der bisherigen Seite liefert dieselbe Sitemap.
- Alle 10 Adressen der bisherigen Seite funktionieren weiter (`pruefen:umstellung`).
- Sprachverweise (hreflang) zwischen `/` und `/it/`, `/services/` und `/it/offerta/`, `/contact/` und `/it/contatto/`.
- Strukturierte Daten auf jeder Seite: Betrieb mit Adresse, Zeiten, Preisspanne, Sprachen Deutsch und Italienisch, Ort Bremgarten AG, Luana Keiser als Person, Website, Seite, Pfad. Auf dem Angebot zusätzlich die Leistungen mit Preisen.
- `/llms.txt` für Assistenten: Angebot, Preise, Zeiten, Sprachen, die Fragen mit beiden Antworten, alle Seiten.
- Platz für Bestätigungscodes in `projekt.mjs` unter `suchdienste`, falls die Bestätigung über DNS nicht geht.

## Vorher von Luana einholen

Stand 2. Dez. 26 gibt es weder eine Search-Console-Property noch ein Google-Unternehmensprofil. Vor der Umstellung braucht es von Luana:

- Zugang zu Hostpoint (Domain und DNS).
- Ein Google-Konto für Search Console und Unternehmensprofil, in dem Nicolas als Inhaber oder Verwalter eingetragen wird. Das Konto gehört Luana, nicht Nicolas.

## Reihenfolge am Tag der Umstellung

1. **Texte freigeben.** In `inhalt/start-it.json`, `inhalt/seiten/it-offerta.md`, `inhalt/seiten/it-contatto.md` und `inhalt/seiten/einfach.md` steht `freigegeben: false`. Solange das so ist, bricht der Bau für die richtige Adresse ab.
2. **Auf live umstellen.** In GitHub unter Settings, Secrets and variables, Actions, Reiter Variables drei Variablen anlegen: `SITE_STUFE` = `live`, `SITE_ADRESSE` = `https://www.xn--brckenwerk-beb.ch`, `SITE_PFAD` = `/`. Leer lassen geht nicht, dann greift der Unterpfad der Testadresse. Unter Settings, Pages die eigene Domain `www.xn--brckenwerk-beb.ch` eintragen und «Enforce HTTPS» einschalten, sobald GitHub das Zertifikat ausgestellt hat.
3. **DNS bei Hostpoint.** `www` als CNAME auf `nbrivio.github.io`. Die Adresse ohne www mit den vier A-Einträgen von GitHub Pages (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153), damit `brückenwerk.ch` auf `www` weiterleitet. Die Einträge für Mail nicht anfassen.
4. **Prüfen.** `npm run pruefen` läuft im Bau mit. Danach von Hand: die acht alten Adressen im Browser aufrufen, `/robots.txt` und `/sitemap-index.xml` öffnen, eine Seite in WhatsApp teilen und die Vorschau ansehen.

## Google Search Console

1. **Zuerst nachsehen, ob es die Property schon gibt.** Die bisherige Seite lief über Squarespace. Ist Luana dort mit ihrem Google-Konto angemeldet, gibt es die Property vielleicht schon, samt Verlauf. Dann nur Nicolas als Inhaber hinzufügen, nichts neu anlegen.
2. **Sonst neu anlegen als Domain-Property** für `xn--brckenwerk-beb.ch` (Google zeigt sie als `brückenwerk.ch`). Eine Domain-Property umfasst www, ohne www, http und https in einem.
3. **Bestätigen über DNS.** Google zeigt einen TXT-Eintrag (`google-site-verification=…`). Diesen bei Hostpoint als TXT-Eintrag auf die Domain ohne Unterdomain setzen. Das kann bis zu einem Tag dauern. Geht DNS nicht, eine URL-Präfix-Property für `https://www.xn--brckenwerk-beb.ch/` anlegen, Methode «HTML-Tag», nur den Code in `projekt.mjs` unter `suchdienste.google` eintragen und pushen.
4. **Sitemap einreichen:** `https://www.xn--brckenwerk-beb.ch/sitemap-index.xml`. War früher `sitemap.xml` eingereicht, dort stehen lassen. Sie liefert dieselben Seiten.
5. **URL-Prüfung** für die Startseite, `/it/`, `/services/` und `/contact/`, jeweils «Indexierung beantragen».
6. **Nach einer und nach vier Wochen** unter «Seiten» nachsehen: Alle 12 Seiten sollten indexiert sein, die alten Adressen ohne Fehler. Unter «Leistung» erscheinen die ersten Suchanfragen.

Eine «Adressänderung» in der Search Console braucht es nicht, die Domain bleibt dieselbe.

## Bing Webmaster Tools

Bing speist auch mehrere Suchassistenten. Unter bing.com/webmasters «Import aus Google Search Console» wählen, dann übernimmt Bing Property und Sitemap ohne eigene Bestätigung. Sonst Code in `projekt.mjs` unter `suchdienste.bing`.

## Google-Unternehmensprofil

Für die Suche vor Ort und für Assistenten wirkt das Unternehmensprofil auf Google Maps oft stärker als die Seite selbst. Mit Luana klären, ob es eines gibt. Name, Adresse, Telefon und Zeiten müssen genau so lauten wie in `inhalt/betrieb.json`, die Website auf `https://www.brückenwerk.ch` zeigen. Sprachen Deutsch und Italienisch eintragen.

## Was GEO hier heisst

Assistenten und die Übersichten der Suchdienste antworten aus Seiten, die sie lesen und einordnen können. Darum:

- Klare Sätze mit Ort, Beruf, Angebot und Preis stehen im Text, nicht nur in Bildern.
- Die Fragen mit beiden Antworten stehen als Text auf der Startseite und in `/llms.txt`.
- Strukturierte Daten nennen Ort, Sprachen, Preise, Zeiten und die Person.
- Keine Crawler gesperrt.
- Gleiche Angaben überall (Seite, Unternehmensprofil, Instagram). Widersprüche kosten Vertrauen bei Menschen und bei Assistenten.
