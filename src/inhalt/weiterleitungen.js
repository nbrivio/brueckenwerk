// Adressen der bisherigen Seite, die nach der Umstellung weiter funktionieren müssen.
// Quelle: ihre sitemap.xml vom 29. Nov. 26, dazu der Warenkorb aus ihrem Kopf.
// Alle Seiten behalten ihre bisherige Adresse, damit die Sichtbarkeit bei Google erhalten bleibt (Entscheid 48).
// Hier stehen nur die zwei Adressen ohne eigene Seite: /home ist die Startseite doppelt, /cart der leere Warenkorb.
// Alle Ziele enden mit Schrägstrich, weil die Seite so ausgeliefert wird.
export const weiterleitungen = {
  '/home': '/',
  '/cart': '/',
};

// Übergangsziele. Die Umstellungsprüfung lässt sie auf der richtigen Adresse nicht durch.
export const vorlaeufig = [];

// Alle Adressen der bisherigen Seite. Die Prüfung stellt sicher, dass jede davon auf eine bestehende Seite führt.
export const bisherigeAdressen = ['/', '/home', '/about', '/services', '/arbeit-und-vorgehensweise', '/galerie-5', '/contact', '/impressum', '/neue-seite', '/cart'];
