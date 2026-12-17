/* Componentes comunes: menú, acordeón, carrusel, lightbox y aviso de imágenes. */
(function () {
  'use strict';

  /* ---- Imágenes pendientes: muestra qué archivo falta ---- */
  function marcarFaltante(img) {
    const marco = img.closest('.marco');
    if (!marco) return;
    marco.classList.add('falta-imagen');
    marco.dataset.archivo = 'Falta: img/' + img.getAttribute('src').split('/').pop().replace('.jpg', '');
  }
  document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') marcarFaltante(e.target); }, true);
  document.querySelectorAll('img').forEach((img) => { if (img.complete && !img.naturalWidth) marcarFaltante(img); });

  /* ---- Menú hamburguesa ---- */
  const boton = document.querySelector('#boton-menu');
  const menu = document.querySelector('#menu');
  if (boton && menu) {
    const abrir = (si) => {
      boton.setAttribute('aria-expanded', String(si));
      menu.classList.toggle('abierto', si);
    };
    boton.addEventListener('click', () => abrir(boton.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') { abrir(false); boton.focus(); }
    });
  }

  /* ---- Acordeón de preguntas frecuentes ---- */
  document.querySelectorAll('.acordeon button').forEach((b) => {
    const panel = document.getElementById(b.getAttribute('aria-controls'));
    b.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    b.addEventListener('click', () => {
      const abierto = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!abierto));
      panel.hidden = abierto;
    });
  });

  /* ---- Carrusel de testimonios (sin avance automático) ---- */
  const carrusel = document.querySelector('.carrusel');
  if (carrusel) {
    const diapos = [...carrusel.querySelectorAll('.diapositiva')];
    const contador = carrusel.querySelector('.contador');
    let actual = 0;
    const mostrar = (i) => {
      actual = (i + diapos.length) % diapos.length;
      diapos.forEach((d, n) => { d.hidden = n !== actual; });
      contador.textContent = `${actual + 1} de ${diapos.length}`;
    };
    carrusel.querySelector('.anterior').addEventListener('click', () => mostrar(actual - 1));
    carrusel.querySelector('.siguiente').addEventListener('click', () => mostrar(actual + 1));
    carrusel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') mostrar(actual - 1);
      if (e.key === 'ArrowRight') mostrar(actual + 1);
    });
    carrusel.querySelector('.controles').hidden = false;
    mostrar(0);
  }

  /* ---- Lightbox de la galería ---- */
  const fotos = [...document.querySelectorAll('.mosaico a')];
  const visor = document.querySelector('#visor');
  if (fotos.length && visor) {
    const img = document.createElement('img');
    visor.querySelector('.visor-marco').append(img);
    const pie = visor.querySelector('.visor-pie');
    let indice = 0;
    const ver = (i) => {
      indice = (i + fotos.length) % fotos.length;
      const mini = fotos[indice].querySelector('img');
      visor.querySelector('.visor-marco').classList.remove('falta-imagen');
      img.alt = mini.alt;
      img.src = fotos[indice].getAttribute('href');
      pie.textContent = `${fotos[indice].dataset.titulo} (${indice + 1} de ${fotos.length}). Ilustración de referencia.`;
    };
    fotos.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); ver(i); visor.showModal(); }));
    visor.querySelector('.cerrar').addEventListener('click', () => visor.close());
    visor.querySelector('.anterior').addEventListener('click', () => ver(indice - 1));
    visor.querySelector('.siguiente').addEventListener('click', () => ver(indice + 1));
    visor.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') ver(indice - 1);
      if (e.key === 'ArrowRight') ver(indice + 1);
    });
    visor.addEventListener('close', () => fotos[indice].focus());
  }
})();
