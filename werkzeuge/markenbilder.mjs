// Rechnet Favicon, Touch-Icon, App-Icons und das Vorschaubild für geteilte Links aus den Farbtoken.
// Zeichen ist der einzelne Bogen aus der Brücke, in Sonne auf Tiefwasser.
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { projekt } from '../projekt.mjs';

const css = await readFile('src/stile/tokens.css', 'utf8');
const farbe = (name) => css.match(new RegExp(`--${projekt.tokenVorsatz}-${name}:\\s*(#[0-9a-f]{3,6})`, 'i'))[1];
const [grund, bogenfarbe, strich] = [farbe('tiefwasser'), farbe('sonne'), farbe('nebel')];

// Ein Bogen: oben ein Halbkreis, unten gerade.
const bogen = (x, unten, breite, hoehe, stil) => {
  const r = breite / 2;
  return `<path d="M${x} ${unten}V${unten - hoehe + r}a${r} ${r} 0 0 1 ${breite} 0V${unten}z" ${stil}/>`;
};
const voll = `fill="${bogenfarbe}"`;

// Das Zeichen auf einer Fläche von 100 Einheiten: abgerundetes Quadrat, Bogen steht auf der unteren Kante.
const zeichen = (rund = 22) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${rund}" fill="${grund}"/>${bogen(30, 100, 40, 72, voll)}</svg>`;

await writeFile('public/favicon.svg', zeichen());
const png = (groesse, rund) => sharp(Buffer.from(zeichen(rund))).resize(groesse, groesse).png({ palette: true });
await png(180, 0).toFile('public/apple-touch-icon.png');
await png(192, 0).toFile('public/icon-192.png');
await png(512, 0).toFile('public/icon-512.png');

// favicon.ico mit 16 und 32 Pixeln, als PNG im ICO-Behälter.
const teile = await Promise.all([16, 32].map((g) => png(g, 22).toBuffer()));
const kopf = Buffer.alloc(6 + 16 * teile.length);
kopf.writeUInt16LE(0, 0);
kopf.writeUInt16LE(1, 2);
kopf.writeUInt16LE(teile.length, 4);
let lage = kopf.length;
teile.forEach((teil, i) => {
  const g = [16, 32][i];
  const o = 6 + 16 * i;
  kopf.writeUInt8(g, o);
  kopf.writeUInt8(g, o + 1);
  kopf.writeUInt16LE(1, o + 4);
  kopf.writeUInt16LE(32, o + 6);
  kopf.writeUInt32LE(teil.length, o + 8);
  kopf.writeUInt32LE(lage, o + 12);
  lage += teil.length;
});
await writeFile('public/favicon.ico', Buffer.concat([kopf, ...teile]));

await writeFile(
  'public/site.webmanifest',
  `${JSON.stringify(
    {
      name: 'Brückenwerk Kinder & Jugend',
      short_name: 'Brückenwerk',
      lang: 'de-CH',
      start_url: './',
      display: 'browser',
      background_color: grund,
      theme_color: grund,
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  )}\n`,
);

// Vorschaubild 1200 auf 630: Luana im Bogen rechts, links das Logo hell auf Tiefwasser.
// Ohne Porträt die Brücke aus drei Jochen.
const portraet = 'src/assets/bilder/portraet-boden.jpg';
const logoHell = 'src/assets/marke/logo-hell.png';
let vorschau;
try {
  const bogenMaske = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="630">${bogen(0, 630, 400, 560, 'fill="#fff"')}</svg>`);
  const foto = await sharp(portraet).resize(400, 560, { fit: 'cover', position: 'north' }).extend({ top: 70, background: '#00000000' }).composite([{ input: bogenMaske, blend: 'dest-in' }]).png().toBuffer();
  const zeichen = await sharp(logoHell).resize(560, 400, { fit: 'inside' }).toBuffer();
  const { height } = await sharp(zeichen).metadata();
  vorschau = sharp({ create: { width: 1200, height: 630, channels: 3, background: grund } }).composite([
    { input: zeichen, left: 90, top: Math.round((630 - height) / 2) },
    { input: foto, left: 720, top: 0 },
  ]);
} catch {
  const leer = `fill="none" stroke="${strich}" stroke-width="3"`;
  vorschau = sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="100%" height="100%" fill="${grund}"/>${bogen(330, 630, 160, 400, voll)}${bogen(520, 630, 160, 480, leer)}${bogen(710, 630, 160, 400, leer)}</svg>`));
}
await vorschau.jpeg({ quality: 86 }).toFile('public/vorschau.jpg');

console.log('✓ favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest, vorschau.jpg');
