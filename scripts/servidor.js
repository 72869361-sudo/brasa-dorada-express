// Servidor local sin dependencias: node scripts/servidor.js  ->  http://localhost:5500
const http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..');
const puerto = Number(process.env.PORT) || 5500;
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((req, res) => {
  let ruta = decodeURIComponent(req.url.split('?')[0]);
  if (ruta.endsWith('/')) ruta += 'index.html';
  const archivo = path.join(raiz, ruta);
  if (!archivo.startsWith(raiz + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(archivo, (error, datos) => {
    if (error) { res.writeHead(404).end('No encontrado'); return; }
    res.writeHead(200, { 'Content-Type': tipos[path.extname(archivo)] || 'application/octet-stream' }).end(datos);
  });
}).listen(puerto, '127.0.0.1', () => console.log(`Abre http://localhost:${puerto}  (Ctrl+C para detener)`));
