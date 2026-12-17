const test = require('node:test'), assert = require('node:assert');
const P = require('../js/pedido.js');
const { validarCampo } = require('../js/validacion.js');
const { productos, categorias } = require('../data/productos.json');
const { distritos } = require('../data/delivery.json');

test('catálogo: 12 platos en 4 categorías', () => {
  assert.strictEqual(productos.length, 12);
  assert.strictEqual(new Set(productos.map((p) => p.categoria)).size, 4);
  assert.strictEqual(categorias.length, 4);
});
test('recalcula subtotal, delivery y total', () => {
  let c = P.fijarCantidad({}, 'medio-pollo', 2);
  c = P.fijarCantidad(c, 'chicha', 1);
  const r = P.calcular(c, productos, 'Comas', distritos);
  assert.deepStrictEqual([r.subtotal, r.delivery, r.total], [80, 4, 84]);
  assert.strictEqual(P.calcular(c, productos, 'Puente Piedra', distritos).total, 88);
});
test('cantidades inválidas quitan el plato y hay un máximo', () => {
  assert.deepStrictEqual(P.fijarCantidad({ chicha: 2 }, 'chicha', -1), {});
  assert.strictEqual(P.fijarCantidad({}, 'chicha', 99).chicha, 20);
});
test('mensaje codificado en la URL', () => {
  const texto = P.mensaje(P.calcular({ chicha: 1 }, productos, 'Comas', distritos), 'Comas');
  const url = P.enlaceWhatsApp('', texto);
  assert.ok(url.startsWith('https://wa.me/?text='));
  assert.strictEqual(decodeURIComponent(url.split('text=')[1]), texto);
});
test('validaciones del formulario', () => {
  const ahora = new Date('2026-12-16T12:00');
  assert.strictEqual(validarCampo('celular', '987654321'), '');
  assert.ok(validarCampo('celular', '887654321'));
  assert.ok(validarCampo('celular', '98765432'));
  assert.ok(validarCampo('fecha', '2026-12-15T12:00', ahora));
  assert.strictEqual(validarCampo('fecha', '2026-12-17T12:00', ahora), '');
  assert.ok(validarCampo('distrito', ''));
});
