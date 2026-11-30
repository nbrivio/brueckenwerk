// Rechnet aus dem Original-Logo (Bilder/bw-logo-original.png, nicht im Repository) die Fassungen für die Seite:
// das ganze Logo freigestellt, hell und dunkel, und eine Querfassung für den Kopf: Brücke links, Schriftzug rechts.
// Beide Teile stammen unverändert aus der Zeichnung, nur ihre Anordnung ist neu.
import sharp from 'sharp';

const QUELLE = 'Bilder/bw-logo-original.png';
const FARBEN = { hell: [0xfb, 0xf3, 0xe5], dunkel: [0x14, 0x2e, 0x33] };

const { data, info } = await sharp(QUELLE).greyscale().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const tinte = (x, y) => data[y * W + x] < 128;

// Zeilenbänder mit Tinte finden: zuerst die Brücke, dann der Schriftzug (Umlautpunkte, BRÜCKENWERK, KINDER & JUGEND).
const baender = [];
let anfang = -1;
for (let y = 0; y <= H; y += 1) {
  const voll = y < H && [...Array(W).keys()].some((x) => tinte(x, y));
  if (voll && anfang < 0) anfang = y;
  if (!voll && anfang >= 0) {
    if (y - anfang > 3) baender.push([anfang, y - 1]);
    anfang = -1;
  }
}
const kasten = (y0, y1) => {
  let x0 = W;
  let x1 = 0;
  for (let y = y0; y <= y1; y += 1) for (let x = 0; x < W; x += 1) if (tinte(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
};
const bruecke = kasten(...baender[0]);
const schrift = kasten(baender[1][0], baender.at(-1)[1]);

// Graustufen werden zur Deckkraft, die Farbe ist einheitlich.
async function einfaerben(bild, [r, g, b]) {
  const { data: grau, info: i } = await bild.greyscale().raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(i.width * i.height * 4);
  for (let k = 0; k < i.width * i.height; k += 1) {
    px[k * 4] = r;
    px[k * 4 + 1] = g;
    px[k * 4 + 2] = b;
    px[k * 4 + 3] = 255 - grau[k];
  }
  return sharp(px, { raw: { width: i.width, height: i.height, channels: 4 } }).png();
}

const RAND = 24;
const ganz = sharp(QUELLE).trim({ threshold: 20 }).extend({ top: RAND, bottom: RAND, left: RAND, right: RAND, background: '#ffffff' });
const ganzPng = await ganz.png().toBuffer();

// Querfassung: Brücke so hoch wie der Schriftzug mal 1.25, mit Abstand dazwischen.
const hoehe = Math.round(schrift.height * 1.25);
const brueckeBild = await sharp(QUELLE).extract(bruecke).resize({ height: hoehe }).toBuffer();
const brueckeBreite = (await sharp(brueckeBild).metadata()).width;
const schriftBild = await sharp(QUELLE).extract(schrift).toBuffer();
const luecke = Math.round(schrift.height * 0.3);
const quer = await sharp({ create: { width: brueckeBreite + luecke + schrift.width + 2 * RAND, height: hoehe + 2 * RAND, channels: 3, background: '#ffffff' } })
  .composite([
    { input: brueckeBild, left: RAND, top: RAND },
    { input: schriftBild, left: RAND + brueckeBreite + luecke, top: RAND + Math.round((hoehe - schrift.height) / 2) },
  ])
  .png()
  .toBuffer();

for (const [name, farbe] of Object.entries(FARBEN)) {
  await (await einfaerben(sharp(ganzPng), farbe)).toFile(`src/assets/marke/logo-${name}.png`);
  await (await einfaerben(sharp(quer), farbe)).toFile(`src/assets/marke/logo-quer-${name}.png`);
}
console.log('✓ src/assets/marke/logo-{hell,dunkel}.png, logo-quer-{hell,dunkel}.png');
