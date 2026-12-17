// Toma img/originales/<nombre>.(png|jpg|webp) y crea WebP grande, WebP pequeño y JPG de respaldo.
const fs = require('fs'), path = require('path'), sharp = require('sharp');
const raiz = path.resolve(__dirname, '..');
const lista = require('./imagenes.json');
(async () => {
  const faltan = [];
  for (const i of lista) {
    const origen = ['png', 'jpg', 'jpeg', 'webp'].map((e) => path.join(raiz, 'img/originales', `${i.nombre}.${e}`)).find(fs.existsSync);
    if (!origen) { faltan.push(i.nombre); continue; }
    const salida = (s) => path.join(raiz, 'img', s);
    if (i.formato === 'png') { await sharp(origen).resize(64, 64).png().toFile(salida('favicon.png')); continue; }
    const base = (ancho) => sharp(origen).rotate().resize(ancho, Math.round((ancho * i.alto) / i.ancho), { fit: 'cover' });
    const chico = i.ancho > 800 ? 640 : 400;
    await base(i.ancho).webp({ quality: 78 }).toFile(salida(`${i.nombre}.webp`));
    await base(chico).webp({ quality: 75 }).toFile(salida(`${i.nombre}-${chico}.webp`));
    await base(i.ancho).jpeg({ quality: 80, mozjpeg: true }).toFile(salida(`${i.nombre}.jpg`));
    console.log('Lista:', i.nombre);
  }
  console.log(faltan.length ? `Faltan ${faltan.length}: ${faltan.join(', ')}` : 'Todas las imágenes están listas.');
})();
