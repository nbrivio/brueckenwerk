# Bilder

Ein Bild erscheint, sobald hier eine Datei mit dem passenden Namen liegt (jpg, png oder webp, mindestens 1600 Pixel an der langen Seite). Solange sie fehlt, steht an der Stelle ein ruhiger Bogen in der Farbe des Kapitels.

| Datei | Wo |
| --- | --- |
| `portraet-boden` | Startseite (Auftakt), Arbeitsweise, Kontakt |
| `portraet-fenster` | Startseite («Ein paar Dinge über mich»), Über mich |
| `raum-1` | Startseite («Wir alle sind unterschiedlich»), Raum |
| `raum-2`, `raum-3` | Raum |
| `raum-4` | Angebot, Raum |

Fürs Erste stammen die Bilder von der bisherigen Website. Ihre Originale liegen in `Bilder/` (nicht im Repository), das Logo dort als `bw-logo-original.png`; die freigestellten Fassungen hell und dunkel liegen in `src/assets/marke/`. Mit `npm run bilder` werden Dateien aus dem Ordner `Bilder/` (nicht im Repository) aufbereitet und hierher gelegt: `bw-portraet-boden.jpg` wird zu `portraet-boden.jpg`. Die Originale ersetzen sie später unter demselben Namen.

Die Alt-Texte stehen in `inhalt/bilder.json`.
