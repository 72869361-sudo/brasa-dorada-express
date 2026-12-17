/* Catálogo dinámico con fetch (R11) e interfaz del armador de pedido (R17). */
(function () {
  'use strict';
  const rejilla = document.querySelector('#rejilla');
  if (!rejilla) return;
  const CLAVE = 'brasa-carrito';
  const $ = (s) => document.querySelector(s);
  let productos = [], tabla = [], whatsapp = '', carrito = {};

  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(carrito)); } catch (e) { /* sin almacenamiento */ } }
  function recuperar() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE)) || {};
      return Object.entries(datos).reduce((c, [id, n]) => Pedido.fijarCantidad(c, id, n), {});
    } catch (e) { return {}; }
  }
  function cambiar(id, cantidad) { carrito = Pedido.fijarCantidad(carrito, id, cantidad); guardar(); pintarPedido(); }

  function foto(p) {
    const marco = crear('div', 'marco marco-plato');
    const picture = crear('picture');
    const fuente = crear('source');
    fuente.type = 'image/webp';
    fuente.srcset = `img/${p.imagen}-400.webp 400w, img/${p.imagen}.webp 800w`;
    fuente.sizes = '(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 92vw';
    const img = crear('img');
    img.alt = p.alt; img.width = 800; img.height = 600; img.loading = 'lazy';
    img.src = `img/${p.imagen}.jpg`;
    picture.append(fuente, img);
    marco.append(picture);
    return marco;
  }

  function tarjeta(p) {
    const art = crear('article', 'card');
    const cuerpo = crear('div', 'card-cuerpo');
    const agregar = crear('button', 'btn btn-primario', 'Agregar');
    agregar.type = 'button';
    agregar.setAttribute('aria-label', `Agregar ${p.nombre} al pedido`);
    agregar.addEventListener('click', () => {
      cambiar(p.id, (carrito[p.id] || 0) + 1);
      $('#aviso').textContent = `${p.nombre} agregado. Tienes ${carrito[p.id]}.`;
    });
    const fila = crear('div', 'card-fila');
    fila.append(crear('p', 'precio', Pedido.soles(p.precio)), agregar);
    cuerpo.append(crear('p', 'etiqueta', p.categoria), crear('h3', 'card-titulo', p.nombre), crear('p', '', p.descripcion), fila);
    art.append(foto(p), cuerpo);
    return art;
  }

  function filtrar(categoria) {
    const visibles = productos.filter((p) => categoria === 'Todos' || p.categoria === categoria);
    rejilla.replaceChildren(...visibles.map(tarjeta));
    $('#conteo').textContent = `${visibles.length} platos`;
    document.querySelectorAll('#filtros button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === categoria)));
  }

  function pintarPedido() {
    const distrito = $('#distrito').value;
    const r = Pedido.calcular(carrito, productos, distrito, tabla);
    // Si el foco estaba en una cantidad, se recupera después de repintar.
    const enfocado = document.activeElement && document.activeElement.dataset.id;
    $('#lineas').replaceChildren(...r.detalle.map((l) => {
      const li = crear('li', 'linea');
      const etiqueta = crear('label', '', l.nombre);
      etiqueta.htmlFor = 'cant-' + l.id;
      const input = crear('input', 'campo cantidad');
      Object.assign(input, { type: 'number', min: 0, max: 20, value: l.cantidad, id: 'cant-' + l.id });
      input.dataset.id = l.id;
      input.addEventListener('change', () => cambiar(l.id, input.value));
      const quitar = crear('button', 'btn-quitar', 'Quitar');
      quitar.type = 'button';
      quitar.setAttribute('aria-label', 'Quitar ' + l.nombre);
      quitar.addEventListener('click', () => cambiar(l.id, 0));
      li.append(etiqueta, input, crear('span', 'importe', Pedido.soles(l.importe)), quitar);
      return li;
    }));
    if (enfocado) { const el = document.getElementById('cant-' + enfocado); if (el) el.focus(); }
    $('#vacio').hidden = r.detalle.length > 0;
    $('#subtotal').textContent = Pedido.soles(r.subtotal);
    $('#delivery').textContent = r.delivery === null ? 'Elige distrito' : Pedido.soles(r.delivery);
    $('#total').textContent = Pedido.soles(r.total);
    const listo = r.detalle.length > 0 && r.delivery !== null;
    const enlace = $('#enviar');
    const texto = listo ? Pedido.mensaje(r, distrito) : '';
    $('#vista-mensaje').textContent = texto || 'Agrega platos y elige tu distrito para ver el mensaje.';
    enlace.hidden = !listo;
    if (listo) enlace.href = Pedido.enlaceWhatsApp(whatsapp, texto);
  }

  async function leer(ruta) {
    const r = await fetch(ruta);
    if (!r.ok) throw new Error(ruta + ': ' + r.status);
    return r.json();
  }

  Promise.all([leer('data/productos.json'), leer('data/delivery.json')]).then(([carta, envio]) => {
    productos = carta.productos; tabla = envio.distritos; whatsapp = envio.whatsapp;
    carrito = recuperar();
    $('#filtros').replaceChildren(...['Todos', ...carta.categorias].map((c) => {
      const b = crear('button', 'btn btn-filtro', c);
      b.type = 'button';
      b.addEventListener('click', () => filtrar(c));
      return b;
    }));
    $('#distrito').append(...tabla.map((d) => new Option(`${d.nombre} (${Pedido.soles(d.costo)})`, d.nombre)));
    $('#distrito').addEventListener('change', pintarPedido);
    $('#vaciar').addEventListener('click', () => { carrito = {}; guardar(); pintarPedido(); });
    filtrar('Todos');
    pintarPedido();
  }).catch((e) => {
    console.error(e);
    $('#aviso').textContent = 'No se pudo cargar la carta. Abre el sitio con un servidor local (ver README), no con doble clic.';
    $('#aviso').classList.remove('sr-only');
  });
})();
