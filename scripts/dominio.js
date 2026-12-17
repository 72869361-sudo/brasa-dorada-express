// Uso: node scripts/dominio.js https://mi-sitio.netlify.app
const fs = require('fs'), path = require('path');
const url = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https:\/\/.+/.test(url)) { console.error('Indica la URL con https://'); process.exit(1); }
const raiz = path.resolve(__dirname, '..');
for (const f of fs.readdirSync(raiz).filter((n) => /\.(html|xml|txt)$/.test(n))) {
  const ruta = path.join(raiz, f);
  fs.writeFileSync(ruta, fs.readFileSync(ruta, 'utf8').replaceAll('https://TU-DOMINIO', url));
}
console.log('Dominio actualizado:', url);
