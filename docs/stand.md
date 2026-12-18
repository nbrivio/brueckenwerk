# Stand und nächste Schritte

Stand: 30. Nov. 26

## Wo wir stehen

- **Erster Stand zur Ansicht:** Startseite, Über mich, Angebot, Arbeitsweise, Raum, Kontakt, Impressum, Datenschutz, Fehlerseite. Alle als Entwurf mit sichtbarem Vermerk.
- **Gestaltung:** Fraunces und Figtree, Tiefwasser, Seegrün, Muschel, Iris und Sonne. Der Bogen aus der Brücke trägt Auftakt, Bilder und Platzhalter.
- **Prüfungen:** alle grün, auf fünf Breiten, ohne JavaScript und mit reduzierter Bewegung.
- **Alte Seite:** aufgenommen (`audit-altseite.md`), alle zehn Adressen leiten auf ihre neue Seite.
- **Bilder:** fehlen noch, an ihrer Stelle stehen Bögen.
- **Repository und Testadresse:** noch nicht angelegt.

## Nächste Schritte

1. Repository anlegen, Dateien aus `einrichten/` verschieben, Testadresse einschalten. Dann kann Luana die Seite am Handy ansehen.
2. Fotos von Luana und vom Raum nach `src/assets/bilder/` (Namen in `src/assets/bilder/LIESMICH.md`).
3. Logo-Dateien aus dem Markenpaket einsetzen, Favicon und Vorschaubild daraus rechnen.
4. Texte mit Luana am lebenden Objekt durchgehen, dann `freigegeben` setzen.
5. Zugang zu Hostpoint: Domain umhängen, Schritt für Schritt in `docs/umstellung.md`. Entwürfe werden auf der richtigen Adresse zurückgehalten, der Umzug wartet also nicht auf jede Freigabe.

## Wo was liegt

| Was | Wo |
| --- | --- |
| Texte der Startseite | `inhalt/start.json` |
| Texte der Unterseiten | `inhalt/seiten/` |
| Kontakt, Zeiten, Preise | `inhalt/betrieb.json` |
| Alt-Texte der Bilder | `inhalt/bilder.json` |
| Farben, Schrift, Skala | `src/stile/tokens.css` |
| Kapitel der Startseite, Unterseiten | `src/pages/index.astro`, `src/stile/seiten.css` |
| Hauptadresse, Seitenliste | `projekt.mjs` |
| Entscheide und offene Punkte | `docs/entscheide.md`, `docs/offene-entscheide.md` |
| Mastergrundlage und Rohmaterial (nicht im Repository) | lokal im Projektordner |
