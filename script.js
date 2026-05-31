// ============================================
// script.js — Sabores del Salvador
// Landing Page · Módulo 4 · Bootcamp Kodigo
// ============================================

// === 1. ESPERAR A QUE EL DOM ESTÉ CARGADO ===
document.addEventListener('DOMContentLoaded', function () {

  // ============================================
  // 2. NAVBAR — Scroll + menú hamburguesa
  // ============================================
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  // Cambiar estilo del navbar al hacer scroll
  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Abrir/cerrar menú hamburguesa (manipulación del DOM)
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('abierto');
  });

  // Cerrar menú al hacer clic en un enlace
  const todosLosLinks = document.querySelectorAll('.nav-link');
  todosLosLinks.forEach(function (enlace) {
    enlace.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinks.classList.remove('abierto');
    });
  });

  // ============================================
  // 3. HORA ACTUAL EN HERO (Manipulación del DOM)
  // ============================================
  const elementoHora = document.getElementById('hora-actual');

  function actualizarHora() {
    const ahora = new Date();
    const horas   = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    const segundos = String(ahora.getSeconds()).padStart(2, '0');
    // Modificamos el contenido del elemento en tiempo real
    elementoHora.textContent = horas + ':' + minutos + ':' + segundos;
  }

  actualizarHora(); // Llamada inicial
  setInterval(actualizarHora, 1000); // Actualizar cada segundo

  // ============================================
  // 4. AÑO EN FOOTER (Manipulación del DOM)
  // ============================================
  const elementoAnio = document.getElementById('anio');
  elementoAnio.textContent = new Date().getFullYear();

  // ============================================
  // 5. FILTROS DEL MENÚ (Manipulación del DOM)
  // ============================================
  const botonesFiltro = document.querySelectorAll('.filtro');
  const tarjetasMenu  = document.querySelectorAll('.menu-card');
  const sinResultados = document.getElementById('sin-resultados');

  botonesFiltro.forEach(function (boton) {
    boton.addEventListener('click', function () {

      // Quitar clase activo de todos los botones
      botonesFiltro.forEach(function (b) {
        b.classList.remove('activo');
      });

      // Añadir clase activo al botón clickeado
      boton.classList.add('activo');

      const categoriaSeleccionada = boton.getAttribute('data-cat');
      let tarjetasVisibles = 0;

      // Mostrar u ocultar tarjetas según la categoría
      tarjetasMenu.forEach(function (tarjeta) {
        const categoriaTarjeta = tarjeta.getAttribute('data-cat');

        if (categoriaSeleccionada === 'todos' || categoriaTarjeta === categoriaSeleccionada) {
          tarjeta.classList.remove('oculta');
          tarjetasVisibles++;
        } else {
          tarjeta.classList.add('oculta');
        }
      });

      // Mostrar mensaje si no hay resultados
      if (tarjetasVisibles === 0) {
        sinResultados.style.display = 'block';
      } else {
        sinResultados.style.display = 'none';
      }
    });
  });

  // ============================================
  // 6. CONTADOR DE CARACTERES EN TEXTAREA
  // ============================================
  const textoMensaje = document.getElementById('mensaje');
  const contadorChar = document.getElementById('char-count');

  textoMensaje.addEventListener('input', function () {
    const cantidad = textoMensaje.value.length;
    contadorChar.textContent = cantidad + ' / 300 caracteres';

    // Cambiar color si se acerca al límite
    if (cantidad > 260) {
      contadorChar.style.color = '#C0392B';
    } else {
      contadorChar.style.color = '';
    }
  });

  // ============================================
  // 7. VALIDACIÓN DEL FORMULARIO CON JAVASCRIPT
  // ============================================
  const formulario    = document.getElementById('reserva-form');
  const mensajeForm   = document.getElementById('form-mensaje');
  const btnSubmit     = document.getElementById('btn-submit');
  const btnTexto      = document.getElementById('btn-texto');

  // --- Funciones auxiliares de validación ---

  // Mostrar error en un campo específico
  function mostrarError(campoId, mensaje) {
    const campo = document.getElementById(campoId);
    const error = document.getElementById('error-' + campoId);
    campo.classList.add('invalido');
    campo.classList.remove('valido');
    if (error) error.textContent = mensaje;
  }

  // Limpiar error de un campo
  function limpiarError(campoId) {
    const campo = document.getElementById(campoId);
    const error = document.getElementById('error-' + campoId);
    campo.classList.remove('invalido');
    campo.classList.add('valido');
    if (error) error.textContent = '';
  }

  // Validar formato de email
  function esEmailValido(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // Validar que la fecha no sea en el pasado
  function esFechaValida(fechaStr) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaIngresada = new Date(fechaStr + 'T00:00:00');
    return fechaIngresada >= hoy;
  }

  // --- Validación en tiempo real al salir de cada campo ---
  document.getElementById('nombre').addEventListener('blur', function () {
    const valor = this.value.trim();
    if (valor.length < 2) {
      mostrarError('nombre', 'El nombre debe tener al menos 2 caracteres.');
    } else {
      limpiarError('nombre');
    }
  });

  document.getElementById('email').addEventListener('blur', function () {
    const valor = this.value.trim();
    if (!valor) {
      mostrarError('email', 'El correo es obligatorio.');
    } else if (!esEmailValido(valor)) {
      mostrarError('email', 'Ingresa un correo electrónico válido.');
    } else {
      limpiarError('email');
    }
  });

  document.getElementById('telefono').addEventListener('blur', function () {
    const valor = this.value.trim();
    if (valor.length < 7) {
      mostrarError('telefono', 'Ingresa un número de teléfono válido.');
    } else {
      limpiarError('telefono');
    }
  });

  document.getElementById('personas').addEventListener('change', function () {
    if (!this.value) {
      mostrarError('personas', 'Selecciona el número de personas.');
    } else {
      limpiarError('personas');
    }
  });

  document.getElementById('fecha').addEventListener('change', function () {
    const valor = this.value;
    if (!valor) {
      mostrarError('fecha', 'Selecciona una fecha de reserva.');
    } else if (!esFechaValida(valor)) {
      mostrarError('fecha', 'La fecha no puede ser en el pasado.');
    } else {
      limpiarError('fecha');
    }
  });

  document.getElementById('hora').addEventListener('change', function () {
    if (!this.value) {
      mostrarError('hora', 'Selecciona una hora preferida.');
    } else {
      limpiarError('hora');
    }
  });

  // --- Validación completa al enviar ---
  formulario.addEventListener('submit', function (event) {
    // Prevenir el envío por defecto del formulario
    event.preventDefault();

    // Ocultar mensaje previo
    mensajeForm.className = 'form-mensaje';
    mensajeForm.textContent = '';

    // Obtener valores de todos los campos
    const nombre   = document.getElementById('nombre').value.trim();
    const email    = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const personas = document.getElementById('personas').value;
    const fecha    = document.getElementById('fecha').value;
    const hora     = document.getElementById('hora').value;
    const terminos = document.getElementById('terminos').checked;

    let formularioValido = true;

    // Validar nombre
    if (nombre.length < 2) {
      mostrarError('nombre', 'El nombre debe tener al menos 2 caracteres.');
      formularioValido = false;
    } else {
      limpiarError('nombre');
    }

    // Validar email
    if (!email) {
      mostrarError('email', 'El correo es obligatorio.');
      formularioValido = false;
    } else if (!esEmailValido(email)) {
      mostrarError('email', 'Ingresa un correo electrónico válido.');
      formularioValido = false;
    } else {
      limpiarError('email');
    }

    // Validar teléfono
    if (telefono.length < 7) {
      mostrarError('telefono', 'Ingresa un número de teléfono válido.');
      formularioValido = false;
    } else {
      limpiarError('telefono');
    }

    // Validar personas
    if (!personas) {
      mostrarError('personas', 'Selecciona el número de personas.');
      formularioValido = false;
    } else {
      limpiarError('personas');
    }

    // Validar fecha
    if (!fecha) {
      mostrarError('fecha', 'Selecciona una fecha de reserva.');
      formularioValido = false;
    } else if (!esFechaValida(fecha)) {
      mostrarError('fecha', 'La fecha no puede ser en el pasado.');
      formularioValido = false;
    } else {
      limpiarError('fecha');
    }

    // Validar hora
    if (!hora) {
      mostrarError('hora', 'Selecciona una hora preferida.');
      formularioValido = false;
    } else {
      limpiarError('hora');
    }

    // Validar términos y condiciones
    const errorTerminos = document.getElementById('error-terminos');
    if (!terminos) {
      errorTerminos.textContent = 'Debes aceptar los términos y condiciones.';
      formularioValido = false;
    } else {
      errorTerminos.textContent = '';
    }

    // Si todo está bien, simular envío exitoso
    if (formularioValido) {
      // Deshabilitar botón y mostrar indicador de carga
      btnSubmit.disabled = true;
      btnTexto.textContent = 'Procesando reserva...';

      // Simular tiempo de procesamiento (como si enviara al servidor)
      setTimeout(function () {
        // Mostrar mensaje de éxito
        mensajeForm.className = 'form-mensaje exito';
        mensajeForm.textContent = '¡Reserva confirmada! Te esperamos, ' + nombre + '. Recibirás un correo de confirmación en ' + email + '.';

        // Limpiar el formulario
        formulario.reset();
        contadorChar.textContent = '0 / 300 caracteres';

        // Quitar clases de validación de todos los campos
        const camposValidados = formulario.querySelectorAll('.valido, .invalido');
        camposValidados.forEach(function (campo) {
          campo.classList.remove('valido', 'invalido');
        });

        // Restaurar botón
        btnSubmit.disabled = false;
        btnTexto.textContent = 'Confirmar Reserva';

        // Hacer scroll al mensaje
        mensajeForm.scrollIntoView({ behavior: 'smooth', block: 'center' });

      }, 1500);

    } else {
      // Mostrar mensaje general de error
      mensajeForm.className = 'form-mensaje error-gen';
      mensajeForm.textContent = 'Por favor corrige los errores marcados antes de continuar.';
      mensajeForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // ============================================
  // 8. ANIMACIÓN AL HACER SCROLL (Intersection Observer)
  // ============================================
  const elementosAnimados = document.querySelectorAll('.menu-card, .valor, .visual-card, .nosotros-text h2');

  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.style.opacity    = '1';
        entrada.target.style.transform  = 'translateY(0)';
        observador.unobserve(entrada.target); // Dejar de observar una vez animado
      }
    });
  }, { threshold: 0.1 });

  // Preparar elementos para animar
  elementosAnimados.forEach(function (elemento) {
    elemento.style.opacity   = '0';
    elemento.style.transform = 'translateY(20px)';
    elemento.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observador.observe(elemento);
  });

}); // Fin DOMContentLoaded
