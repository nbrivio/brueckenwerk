// Bereitet Fotos aus dem Ordner Bilder/ (nicht im Repository) für die Seite auf:
// «bw-portraet-boden.jpg» wird zu src/assets/bilder/portraet-boden.jpg, höchstens 2000 Pixel an der langen Seite.
// Die Seite rechnet daraus beim Bau WebP in passenden Grössen. Ein Original ersetzt ein Bild unter demselben Namen.
import { readdir } from 'node:fs/promises';
import sharp from 'sharp';

const dateien = (await readdir('Bilder')).filter((d) => /^bw-.+\.(jpe?g|png|webp|heic)$/i.test(d) && !d.startsWith('bw-logo'));
for (const datei of dateien) {
  const name = datei.replace(/^bw-/, '').replace(/\.\w+$/, '');
  await sharp(`Bilder/${datei}`).rotate().resize(2000, 2000, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(`src/assets/bilder/${name}.jpg`);
  console.log(`✓ ${datei} → src/assets/bilder/${name}.jpg`);
}
if (dateien.length === 0) console.log('Keine Bilder in Bilder/ gefunden (Muster bw-name.jpg).');
