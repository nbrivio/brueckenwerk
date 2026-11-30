// Adressen der bisherigen Seite, die nach der Umstellung weiter funktionieren müssen.
// Quelle: ihre sitemap.xml vom 29. Nov. 26, dazu der Warenkorb aus ihrem Kopf.
// /impressum gibt es neu unter derselben Adresse. Hier stehen nur die, die umziehen.
// Alle Ziele enden mit Schrägstrich, weil die Seite so ausgeliefert wird.
export const weiterleitungen = {
  '/home': '/',
  '/cart': '/',
  '/about': '/ueber-mich/',
  '/services': '/angebot/',
  '/arbeit-und-vorgehensweise': '/arbeitsweise/',
  '/galerie-5': '/raum/',
  '/contact': '/kontakt/',
  '/neue-seite': '/datenschutz/',
};

// Übergangsziele. Die Umstellungsprüfung lässt sie auf der richtigen Adresse nicht durch.
export const vorlaeufig = [];

// Alle Adressen der bisherigen Seite. Die Prüfung stellt sicher, dass jede davon auf eine bestehende Seite führt.
export const bisherigeAdressen = ['/', '/home', '/about', '/services', '/arbeit-und-vorgehensweise', '/galerie-5', '/contact', '/impressum', '/neue-seite', '/cart'];
