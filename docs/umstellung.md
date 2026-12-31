# Umstellung auf www.brückenwerk.ch

Stand: 31. Dez. 26. Die Seite ist bereit, alle Seiten sind freigegeben. Offen ist noch, die Domain bei Hostpoint umzuhängen.

## Was schon erledigt ist

- **Live-Bau geprüft:** Bei jedem Push baut der Job «Trockenlauf für die richtige Adresse» die Seite zusätzlich genau so, wie sie auf www.brückenwerk.ch laufen wird, und lässt alle Prüfungen darüber laufen: Canonical, Sitemap, robots.txt, alle zehn alten Adressen, Barrierefreiheit, Ladezeit. Ist er grün, klappt der Umzug.
- **Entwürfe werden zurückgehalten:** Was noch nicht freigegeben ist, erscheint auf der richtigen Adresse nicht: kein Menüpunkt, kein Verweis, nicht in Sitemap, `llms.txt` und Sprachverweisen, die Adresse selbst führt auf die Fehlerseite. Heute betrifft das keine Seite mehr.
- **Eine Variable statt drei:** `SITE_STUFE = live` genügt. Hauptadresse und Unterpfad kommen dann aus `projekt.mjs`.
- **Suchmaschinen:** Ablauf für Search Console und Bing in `search-console.md`.

## 1. Texte freigeben

Alle Seiten sind freigegeben, diese fünf seit dem 31. Dez. 26 im Auftrag von Nicolas. Will Luana eine davon noch zurückhalten, genügt `freigegeben: false` in ihrer Datei:

| Seite | Datei |
| --- | --- |
| Tanzen an Schulen | `inhalt/seiten/tanz.md` (offene Angaben in `offene-entscheide.md`, Punkt 33) |
| Einfach erklärt | `inhalt/seiten/einfach.md` |
| Italienisch: Start, Offerta, Contatto | `inhalt/start-it.json`, `inhalt/seiten/it-offerta.md`, `inhalt/seiten/it-contatto.md` |

Der Leitsatz «Ich baue Brücken zwischen Kindern und Erwachsenen» ist gekürzt und braucht noch Luanas Ja.

## 2. Umzug

Reihenfolge einhalten. GitHub warnt: Wer DNS umstellt, bevor die Domain in GitHub eingetragen ist, öffnet sie für fremde Seiten.

1. **Domain bei GitHub bestätigen** (einmalig, im Konto nbrivio): Settings, Pages, «Add a domain», `brückenwerk.ch` in der Form `xn--brckenwerk-beb.ch`. GitHub zeigt einen TXT-Eintrag. Diesen bei Hostpoint anlegen, dann «Verify».
2. **Domain im Repository eintragen:** Repository, Settings, Pages, Custom domain: `www.xn--brckenwerk-beb.ch`, speichern. Eine CNAME-Datei braucht es nicht, die Seite wird über Actions veröffentlicht.
3. **DNS bei Hostpoint** (Zone von xn--brckenwerk-beb.ch). Nur diese Einträge ändern, Mail- und andere TXT-Einträge stehen lassen. Die bisherigen Einträge, die auf Squarespace zeigen, ersetzen:

   | Name | Typ | Wert |
   | --- | --- | --- |
   | `www` | CNAME | `nbrivio.github.io.` |
   | `@` | A | `185.199.108.153` |
   | `@` | A | `185.199.109.153` |
   | `@` | A | `185.199.110.153` |
   | `@` | A | `185.199.111.153` |
   | `@` | AAAA | `2606:50c0:8000::153` |
   | `@` | AAAA | `2606:50c0:8001::153` |
   | `@` | AAAA | `2606:50c0:8002::153` |
   | `@` | AAAA | `2606:50c0:8003::153` |

   GitHub leitet die Adresse ohne www dann von selbst auf www weiter.
4. **Variable setzen:** Repository, Settings, Secrets and variables, Actions, Variables: `SITE_STUFE` = `live`.
5. **Neu bauen:** Actions, «Prüfen und veröffentlichen», «Run workflow» auf `main`.
6. **HTTPS:** Sobald GitHub das Zertifikat ausgestellt hat (Minuten bis 24 Stunden), in Settings, Pages «Enforce HTTPS» einschalten.
7. **Kontrolle:** www.brückenwerk.ch und brückenwerk.ch öffnen, eine alte Adresse wie `/galerie-5` und `/home` probieren, `/robots.txt` muss `Allow: /` zeigen.
8. **Suchmaschinen:** weiter nach `search-console.md`.
9. **Squarespace** erst kündigen, wenn die neue Seite unter beiden Schreibweisen mit HTTPS läuft.

Ab Schritt 5 gibt es die Testadresse nicht mehr, GitHub Pages zeigt eine Seite pro Repository.

## Zurück

Geht etwas schief: Variable `SITE_STUFE` löschen und neu bauen, dann läuft wieder die Testfassung. Die DNS-Einträge von Squarespace vorher notieren, dann lassen sie sich wieder herstellen.

## Später

- Zweite Adresse ohne Umlaut (`offene-entscheide.md`, Punkt 29): bei Hostpoint als Weiterleitung auf www.brückenwerk.ch einrichten. GitHub Pages nimmt nur eine eigene Domain.

Quelle für die Einträge: GitHub Docs, «Managing a custom domain for your GitHub Pages site», abgerufen 18. Dez. 26.
