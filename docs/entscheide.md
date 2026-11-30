# Entscheide

Regel mit Begründung. Neue Einträge unten anfügen, mit Datum.

## 29. Nov. 26

1. **Unterbau wie Apérozauber und Sie&Er:** Astro statisch, GitHub Pages, Inhalte als geprüfte Dateien, Qualitätstore bei jedem Push. Was übernommen ist und was nicht, steht in `uebernommen.md`.
2. **Gestaltung und Inhalt bekommen eine eigene Basis.** Der Rohbau ist farblos und setzt keine Schrift, damit nichts vorentschieden ist. Die Mastergrundlage vom 29. Nov. 26 ist Eingabe für die Gestaltungsphase, nicht ihr Ergebnis.
3. **Projektangaben stehen an einer Stelle,** in `projekt.mjs`.
4. **Schreibweise der Marke ist «Brückenwerk Kinder & Jugend».** Das Gate prüft es.
5. **Rohmaterial bleibt lokal.** Mastergrundlage, Bildoriginale und Druckentwürfe stehen in `.gitignore`, weil das Repository öffentlich ist.
6. **Alle neun Adressen der bisherigen Seite sind von Anfang an abgesichert.** Fünf führen vorläufig auf die Startseite und halten den Livegang auf, bis ihre neue Seite steht.
7. **Hauptadresse ist `www.brückenwerk.ch`,** technisch `https://www.xn--brckenwerk-beb.ch`. Mit `www`, weil die bisherige Seite so in ihrer Sitemap steht.
8. **Die bisherige Seite ist aufgenommen** (`audit-altseite.md`). Ihre Sitemap bestätigt die acht Adressen aus der Mastergrundlage. Dazu kommt der Warenkorb, der ebenfalls auf die Startseite führt.
9. **Kontaktangaben und Instagram sind von der bisherigen Seite übernommen** und stehen in `inhalt/betrieb.json`. Sie gelten bis zur Bestätigung durch Luana als Arbeitsstand.

## 30. Nov. 26

10. **Ohne Squarespace.** Die neue Seite ersetzt die bisherige ganz. Formular, Terminbuchung und Warenkorb von Squarespace entfallen.
11. **Domain und DNS folgen später**, sobald der Zugang zu Hostpoint da ist. Bis dahin läuft die Testadresse.
12. **Erster Stand zur Ansicht für Luana.** Alle Seiten sind gebaut und als Entwurf markiert. Luana prüft die Texte direkt an der Seite.
13. **Farben:** Tiefwasser, Seegrün, Muschel und Iris aus der Mastergrundlage bleiben. Aprikose wirkte altrosa und ist durch **Sonne** (`#FFC94D`) ersetzt. Sonne steht nur auf dunklem Grund (Kontrast 9,3:1 mit Tiefwasser) und trägt Knöpfe, den gewählten Bogen und die Ziffern. Tonrot bleibt für den Fokus auf hellem Grund.
14. **Schrift: Fraunces für Titel, Figtree für Text.** Ein eigenes Paar, nicht das von Apérozauber. Fraunces mit weicher Achse wirkt warm und erzählend, Figtree ist freundlich und gut lesbar. Atkinson Hyperlegible war geprüft und verworfen: Ihre durchgestrichene Null liest sich in Preisen und Telefonnummern fremd.
15. **Auftakt ohne Scroll-Übernahme.** Die drei Themen stehen als drei Bögen, wie die Joche einer Brücke. Ein Tipp auf einen Bogen hebt die passende Zeile hervor und zeigt den Satz dazu. Die Seite scrollt normal. Das funktioniert ganz ohne Skript; ohne Unterstützung im Browser stehen alle drei Sätze da.
16. **Neues Kapitel «Was du mich fragen darfst».** Vier Fragen, die sich Kinder vor dem ersten Treffen stellen, als Sprechblasen zum Antippen. Die Antwort erscheint gross daneben. Das ist der persönlichste Moment der Seite und der, der überrascht. Die Antworten zur Vertraulichkeit sind fachliche Aussagen und müssen von Luana bestätigt werden.
17. **Neue Adressen auf Deutsch:** `/ueber-mich/`, `/angebot/`, `/arbeitsweise/`, `/raum/`, `/kontakt/`. Alle alten Adressen leiten weiter.
18. **Kein Formular.** Kontakt über Telefon und Mail, gross auf der Kontaktseite. Dazu ein Hinweis auf die 147 von Pro Juventute für dringende Fälle.
19. **Bilder folgen.** Wo ein Foto hingehört, steht ein Bogen in der Farbe des Kapitels. Ein Bild erscheint, sobald die Datei in `src/assets/bilder/` liegt.
20. **Texte ohne Floskeln.** Das Seiten-Gate prüft neu auch Bindestriche als Gedankenstrich, «nicht nur, sondern», typische Floskeln und austauschbare Knopfbeschriftungen.
21. **Texte von der bisherigen Seite, überarbeitet.** Grundlage sind Luanas eigene Texte. Sprache und Satzbau sind geschärft, ihre Bilder und Sätze bleiben: «Wir alle sind unterschiedlich», «Der erste Schritt ist nicht immer einfach, und das ist völlig in Ordnung», «Kindern eine starke Stimme geben», Pestalozzi, Gitarre, Sport einmal im Jahr, «Denn was wäre die Welt ohne Lachen?».
22. **Luana steht im Zentrum.** Der Auftakt zeigt sie im grossen Bogen und beginnt mit «Ich bin Luana». Neues Kapitel «Ein paar Dinge über mich» mit ihren eigenen Sätzen. Am Schluss jeder Seite steht ihre Telefonnummer gross, nicht ein Formular.
23. **Keine nummerierten Abläufe.** Der Ablauf in drei Schritten ist ersetzt durch einen Satz von Luana und ihre Nummer.
24. **Bilder von der bisherigen Seite** bis zu den Originalen: zwei Porträts, vier Raumfotos. `npm run bilder` bereitet sie aus `Bilder/` auf.
25. **Fahrkosten geklärt:** Die bisherige Seite rechnet nur den Weg über 15 Kilometer hinaus, CHF 0.70 je Kilometer.
26. **Adresse lesbar beim Teilen.** Canonical, og:url, strukturierte Daten und `llms.txt` stehen als `https://www.brückenwerk.ch/…`. Teilen-Menüs und Linkvorschauen übernehmen diese Form, statt `xn--brckenwerk-beb.ch` zu zeigen. Sitemap und robots.txt bleiben technisch, weil Suchmaschinen dort ASCII erwarten. Die Umstellungsprüfung sichert beides.
27. **Favicon-Satz:** SVG, ICO mit 16 und 32 Pixeln, Touch-Icon, App-Icons 192 und 512 und Manifest. Zeichen ist der einzelne Bogen in Sonne auf Tiefwasser.
28. **Titelschrift statt Fraunces** (30. Nov. 26). Fraunces wirkte altmodisch. Parkinsans ist zeitgemäss, klar und warm; Figtree bleibt für Text. Funnel Display aus derselben Familie war kurz im Einsatz: Ihr Sporn am «b» las sich fett wie ein Punkt vor dem Wort. Kursive Zeilen sind durch leichte Schnitte ersetzt.
29. **Bilder der bisherigen Seite eingesetzt:** Porträt am Boden im Auftakt, Porträt am Fenster bei «Ein paar Dinge über mich» und auf «Über mich», die vier Raumfotos. Originale in `Bilder/`, nicht im Repository.
30. **Logo freigestellt** aus der Datei der bisherigen Seite, hell für dunkle Flächen, dunkel für helle. Steht im Fuss. Das Vorschaubild beim Teilen zeigt Logo und Luana im Bogen.
31. **Die drei Zeilen im Auftakt schreiben sich** beim Laden nacheinander, Buchstabe für Buchstabe, in Sonne. Die drei Bögen zum Antippen entfallen, ebenso die Sätze je Bogen; an ihrer Stelle steht ein einziger Satz. Das Schreiben dauert unter fünf Sekunden und endet ruhig, nichts blinkt weiter. Ohne Skript und bei reduzierter Bewegung stehen die Zeilen einfach da, Vorleseprogramme hören den ganzen Satz.
32. **Titelschrift Parkinsans** (30. Nov. 26, ersetzt Funnel Sans). Warm, menschlich und unverwechselbar, ohne kindlich zu wirken. Verglichen am echten Auftakt mit Epilogue, Instrument Sans, Gabarito, Host Grotesk, Syne, Gloock und Funnel Sans. Wechsel ist eine Datei und ein Name in `src/stile/tokens.css`.
33. **Eine Zeile statt drei.** «im Alltag» schreibt sich, wird Buchstabe für Buchstabe gelöscht, dann «in der Schule», dann «in der Familie», in Schleife. Weil das länger als fünf Sekunden läuft, gibt es «Schrift anhalten» (WCAG 2.2.2). Die Zeile pausiert, solange sie nicht im Bild ist. Ohne Skript und bei reduzierter Bewegung stehen die drei Zeilen untereinander.
34. **Logo im Kopf** als Querfassung: Brücke links, Schriftzug rechts, beide Teile unverändert aus der Original-Zeichnung. Hell auf dunklen, dunkel auf hellen Flächen. Erzeugt mit `npm run logo` aus `Bilder/bw-logo-original.png`. Mit den Originaldateien aus dem Markenpaket ersetzen.
35. **Titelschrift Host Grotesk** (30. Nov. 26, Entscheid Nicolas aus dem Vergleich von acht Schriften, ersetzt Parkinsans). Figtree bleibt für Text.

## 30. Nov. 26, nach der kritischen Prüfung

36. **Leitidee «Eine Frage, zwei Antworten».** Luana vermittelt zwischen einem Kind und seinen Erwachsenen. Jede Frage steht zweimal da: links für das Kind auf Muschel und per Du, rechts für die Erwachsenen auf Tiefwasser und per Sie. Die Brücke ist damit der Aufbau der Seite, nicht mehr eine Maske für Fotos.
37. **Auftakt neu: zwei Ufer.** Luanas Name läuft gross über beide Flächen und wechselt an der Naht die Farbe. Ihr Porträt am Boden steht auf der Naht, halb auf jeder Fläche. Freigestellte Personen gibt es bei uns nicht. Links die Frage des Kindes, rechts die der Erwachsenen. «Nächste Frage» wechselt beide zugleich, nichts läuft von selbst. Der Tippeffekt und «Schrift anhalten» entfallen.
38. **Kopf über dem Auftakt:** Logo dunkel auf Muschel, Navigation hell auf Tiefwasser (`zwei` in `Seite.astro` und `Kopf.astro`).
39. **Sonne ist Luanas Farbe.** Das Band «Ich höre euch beiden zu» und die Linie auf der Naht stehen in Sonne.
40. **Drei Fragenpaare als erster Stand** in `inhalt/start.json` unter `paare`. Die Kinderantworten sind die bisherigen. Die drei Antworten für Erwachsene sind Entwürfe und von Luana zu bestätigen, vor allem die zur Vertraulichkeit. Die Kapitel «Kinder verdienen eine starke Stimme» und «Was du mich fragen darfst» gehen darin auf.
41. **Die Brückenform bleibt und trägt jetzt die Idee.** Unter dem Namen spannt sich eine Brücke aus drei Jochen über beide Ufer: links fragt das Kind, rechts fragen die Erwachsenen, im mittleren und höchsten Joch steht Luanas Bild. Die äusseren Joche und das Band darunter sind in Sonne und bilden zusammen eine Form. Fotos stehen weiter im Bogen. Der Beruf steht rechts über dem Namen und gehört zum Titel der Seite: «Ich bin Luana, Sozialpädagogin in Bremgarten».
42. **Die Brücke läuft durch die ganze Startseite.** Bei den Fragenpaaren steht der Titel als flaches Joch auf einer Linie in Sonne, auf der Naht markiert ein kleiner Bogen jedes Paar. Am Handy steht jede Antwort für Erwachsene in einem flachen, dunklen Joch. «Wir alle sind unterschiedlich» zeigt die drei Treffpunkte als drei Joche: im ersten das Raumfoto, daneben eines in Sonne und eines in Muschel. Diese Brücke steht auf dem Kapitel «Der erste Schritt».
43. **Auftakt ruhig** (Entscheid Nicolas, ersetzt 37 bis 39 und den Auftakt aus 41). Im Zentrum steht ein Satz, wofür Brückenwerk da ist, nicht der Name: «Ich baue Brücken zwischen Kindern und ihren Erwachsenen». Darüber Name und Beruf klein, darunter ein Satz von Luana und ein Knopf zum Anrufen. Eine Fläche in Muschel, keine Bewegung, kein Wechsel der Fragen. Luanas Bild steht im Bogen genau auf der Naht, an der sich die Seite darunter in die zwei Ufer teilt. Das Band in Sonne entfällt. Der Satz ist ein Entwurf und von Luana zu bestätigen.
44. **Auftakt mit Brücke** (ersetzt 43 im Bild, der Leitsatz bleibt). Links gross der Leitsatz, rechts Luanas Satz und «Luana anrufen». Darunter über die ganze Breite die Brücke aus drei Bögen: links in Sonne «Für Kinder und Jugendliche», in der Mitte Luana, rechts in Tiefwasser «Für Eltern und Fachpersonen». Die Bögen stehen auf der Naht der Fragenpaare, der dunkle rechte Bogen steht auf dem dunklen Ufer. Beim Laden steigen die Bögen einmal auf, sonst bewegt sich nichts. Am Handy tragen die äusseren Bögen keine sichtbare Schrift.
45. **Repository und Veröffentlichung** (30. Nov. 26). `github.com/nbrivio/brueckenwerk`, öffentlich, Zweig `main`. GitHub Pages mit Quelle «GitHub Actions». Jeder Push auf `main` baut, prüft und veröffentlicht auf der Testadresse `https://nbrivio.github.io/brueckenwerk/`. Die Einrichtungsdateien liegen an ihrem Platz, der Ordner `einrichten/` entfällt.
