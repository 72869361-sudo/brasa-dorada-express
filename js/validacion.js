/* Validación del formulario de contacto (R03 y R09). */
(function (global) {
  'use strict';
  const REGEX = {
    nombre: /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' ]{3,60}$/,
    celular: /^9\d{8}$/
  };

  /** Devuelve el mensaje de error o '' si el valor es correcto. */
  function validarCampo(campo, valor, ahora = new Date()) {
    const v = String(valor || '').trim();
    switch (campo) {
      case 'nombre': return REGEX.nombre.test(v) ? '' : 'Escribe tu nombre (solo letras, mínimo 3).';
      case 'celular': return REGEX.celular.test(v) ? '' : 'El celular debe tener 9 dígitos y empezar con 9.';
      case 'distrito': return v ? '' : 'Selecciona un distrito de la lista.';
      case 'tipo': return v ? '' : 'Selecciona el tipo de consulta.';
      case 'fecha':
        if (!v) return 'Elige la fecha y la hora deseadas.';
        // Se compara por día y hora: no se aceptan momentos pasados.
        return new Date(v) >= ahora ? '' : 'La fecha y hora no pueden ser anteriores a este momento.';
      case 'mensaje': return v.length >= 10 ? '' : 'Cuéntanos un poco más (mínimo 10 caracteres).';
      default: return '';
    }
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports = { validarCampo, REGEX }; return; }

  const form = document.querySelector('#form-contacto');
  if (!form) return;
  form.noValidate = true; // sin JavaScript siguen actuando required y pattern
  const campos = ['nombre', 'celular', 'distrito', 'tipo', 'fecha', 'mensaje'];
  const estado = document.querySelector('#estado-formulario');
  const fecha = form.elements.fecha;
  const local = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
  fecha.min = local.toISOString().slice(0, 16);

  function revisar(nombre) {
    const control = form.elements[nombre];
    const error = validarCampo(nombre, control.value);
    control.setAttribute('aria-invalid', String(Boolean(error)));
    document.querySelector('#error-' + nombre).textContent = error;
    return !error;
  }

  campos.forEach((n) => {
    form.elements[n].addEventListener('blur', () => revisar(n));
    form.elements[n].addEventListener('input', () => {
      if (form.elements[n].getAttribute('aria-invalid') === 'true') revisar(n);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const malos = campos.filter((n) => !revisar(n));
    if (malos.length) {
      estado.textContent = `Revisa ${malos.length} campo(s) marcados.`;
      form.elements[malos[0]].focus();
      return;
    }
    estado.textContent = `¡Gracias, ${form.elements.nombre.value.trim()}! Tu consulta fue registrada (envío simulado: no se guarda ningún dato).`;
    form.reset();
    campos.forEach((n) => form.elements[n].removeAttribute('aria-invalid'));
  });
})(typeof window !== 'undefined' ? window : globalThis);
