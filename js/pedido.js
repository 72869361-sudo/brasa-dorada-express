/* Armador de pedido (R17): funciones puras, sin DOM, para poder probarlas. */
(function (global) {
  'use strict';
  const MAXIMO = 20;

  /** Devuelve un carrito nuevo con la cantidad indicada (0 quita el plato). */
  function fijarCantidad(carrito, id, cantidad) {
    const nuevo = { ...carrito };
    const n = Math.min(MAXIMO, Math.max(0, Math.trunc(Number(cantidad) || 0)));
    if (n === 0) delete nuevo[id];
    else nuevo[id] = n;
    return nuevo;
  }

  /** Convierte {id: cantidad} en líneas con nombre, precio e importe. */
  function lineas(carrito, productos) {
    return productos
      .filter((p) => carrito[p.id] > 0)
      .map((p) => ({ id: p.id, nombre: p.nombre, precio: p.precio, cantidad: carrito[p.id], importe: p.precio * carrito[p.id] }));
  }

  /** Costo de delivery según la tabla del JSON; null si no se eligió distrito. */
  function costoDelivery(distrito, tabla) {
    const fila = tabla.find((d) => d.nombre === distrito);
    return fila ? fila.costo : null;
  }

  function calcular(carrito, productos, distrito, tabla) {
    const detalle = lineas(carrito, productos);
    const subtotal = detalle.reduce((suma, l) => suma + l.importe, 0);
    const delivery = detalle.length ? costoDelivery(distrito, tabla) : null;
    return { detalle, subtotal, delivery, total: subtotal + (delivery || 0) };
  }

  const soles = (n) => 'S/ ' + n.toFixed(2);

  /** El mensaje se arma como texto plano (nunca con innerHTML). */
  function mensaje(resumen, distrito) {
    return [
      'Hola, Brasa Dorada Express. Quiero hacer este pedido:',
      ...resumen.detalle.map((l) => `- ${l.cantidad} x ${l.nombre}: ${soles(l.importe)}`),
      `Subtotal: ${soles(resumen.subtotal)}`,
      `Delivery (${distrito}): ${soles(resumen.delivery)}`,
      `TOTAL: ${soles(resumen.total)}`
    ].join('\n');
  }

  /** Sin número, WhatsApp pide elegir el contacto. */
  function enlaceWhatsApp(numero, texto) {
    const destino = String(numero || '').replace(/\D/g, '');
    return `https://wa.me/${destino}?text=${encodeURIComponent(texto)}`;
  }

  const api = { fijarCantidad, lineas, costoDelivery, calcular, soles, mensaje, enlaceWhatsApp };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.Pedido = api;
})(typeof window !== 'undefined' ? window : globalThis);
