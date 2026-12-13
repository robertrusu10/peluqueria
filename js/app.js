/* =========================================================
   Lino · Estudio de peluquería — Demo conceptual
   JavaScript puro, sin dependencias.
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* -------------------------------------------------------
     1. Datos: una sola fuente para la carta y el modal
     ------------------------------------------------------- */
  var CATEGORIES = [
    { id: 'corte', letter: 'A', name: 'Corte & Estilismo',
      intro: 'Partimos de tus facciones, de cómo crece tu pelo y del tiempo que quieres dedicarle cada mañana.' },
    { id: 'color', letter: 'B', name: 'Color & Mechas',
      intro: 'Tintes de base vegetal y técnicas a mano alzada para que el color crezca bien, no solo que salga bien.' },
    { id: 'barberia', letter: 'C', name: 'Barbería & Arreglo de Barba',
      intro: 'Barbería clásica con navaja, toalla caliente y el tiempo necesario para cada perfil.' },
    { id: 'tratamientos', letter: 'D', name: 'Tratamientos Capilares',
      intro: 'Rituales cortos para devolver al cabello lo que el calor, el sol y el color le quitan.' }
  ];

  var SERVICES = [
    { id: 'diagnostico', cat: 'corte', name: 'Diagnóstico y consulta', min: 15, price: 0,
      desc: 'Estudio de facciones, textura y rutina antes de tocar la tijera. Incluido en cualquier servicio.' },
    { id: 'corte-mujer', cat: 'corte', name: 'Corte y peinado', min: 60, price: 42,
      desc: 'Lavado, corte adaptado a tus facciones y secado con forma.' },
    { id: 'corte-hombre', cat: 'corte', name: 'Corte masculino', min: 40, price: 24,
      desc: 'Tijera y máquina, lavado y acabado con producto mate.' },
    { id: 'corte-infantil', cat: 'corte', name: 'Corte infantil', min: 30, price: 16,
      desc: 'Hasta 12 años, sin prisas y con un acabado sencillo de mantener.' },
    { id: 'brushing', cat: 'corte', name: 'Secado y peinado', min: 40, price: 26,
      desc: 'Brushing liso, ondas al agua o volumen en raíz.' },
    { id: 'recogido', cat: 'corte', name: 'Recogido de evento', min: 75, price: 55, from: true,
      desc: 'Con prueba previa: trenzados, moños bajos y semirrecogidos.' },

    { id: 'raiz', cat: 'color', name: 'Color de raíz', min: 75, price: 48,
      desc: 'Tinte de base vegetal sin amoníaco para raíz de hasta 3 cm.' },
    { id: 'color-completo', cat: 'color', name: 'Color completo', min: 105, price: 62, from: true,
      desc: 'Igualación de medios y puntas con un matiz formulado a medida.' },
    { id: 'balayage', cat: 'color', name: 'Balayage a mano alzada', min: 180, price: 115, from: true,
      desc: 'Aclarado pintado a mano para un crecimiento suave, sin línea de raíz.' },
    { id: 'mechas', cat: 'color', name: 'Mechas finas con papel', min: 150, price: 90, from: true,
      desc: 'Luminosidad repartida y controlada, ideal para rubios fríos.' },
    { id: 'gloss', cat: 'color', name: 'Baño de brillo', min: 30, price: 22,
      desc: 'Matiz semipermanente que corrige el tono y devuelve el reflejo.' },

    { id: 'corte-barberia', cat: 'barberia', name: 'Corte clásico de barbería', min: 45, price: 26,
      desc: 'Degradado a máquina o tijera, perfilado de nuca y patillas.' },
    { id: 'barba', cat: 'barberia', name: 'Arreglo de barba', min: 30, price: 18,
      desc: 'Diseño de línea con navaja, recorte y aceite hidratante.' },
    { id: 'afeitado', cat: 'barberia', name: 'Afeitado tradicional', min: 40, price: 24,
      desc: 'Toalla caliente, espuma a brocha y navaja de hoja simple.' },
    { id: 'corte-barba', cat: 'barberia', name: 'Corte + barba', min: 70, price: 39,
      desc: 'El servicio completo de barbería en una sola cita.' },
    { id: 'canas', cat: 'barberia', name: 'Camuflaje de canas', min: 30, price: 20,
      desc: 'Pigmento suave en cabello o barba que reduce el gris sin efecto tinte.' },

    { id: 'hidratacion', cat: 'tratamientos', name: 'Ritual hidratante', min: 30, price: 25,
      desc: 'Mascarilla botánica con calor y masaje de cuello y cuero cabelludo.' },
    { id: 'bond', cat: 'tratamientos', name: 'Reparación de enlaces', min: 45, price: 38,
      desc: 'Reconstruye la fibra tras decoloraciones o planchas frecuentes.' },
    { id: 'detox', cat: 'tratamientos', name: 'Detox de cuero cabelludo', min: 40, price: 32,
      desc: 'Exfoliación suave y equilibrio de grasa para raíces cargadas.' },
    { id: 'alisado', cat: 'tratamientos', name: 'Alisado orgánico', min: 150, price: 140, from: true,
      desc: 'Reduce el encrespado hasta tres meses, sin formol.' }
  ];

  var STYLISTS = [
    { id: 'indiferente', name: 'Indiferente', role: 'Primer hueco libre' },
    { id: 'lucia', name: 'Lucía', role: 'Dirección · Color' },
    { id: 'marco', name: 'Marco', role: 'Barbería clásica' },
    { id: 'ines', name: 'Inés', role: 'Corte · Tratamientos' }
  ];

  /* Horario: 0 = domingo … 6 = sábado */
  var WEEKDAY_SLOTS = { 'Mañana': ['10:00', '11:00', '12:00', '13:00'], 'Tarde': ['16:00', '17:00', '18:00', '19:00'] };
  var SCHEDULE = {
    2: WEEKDAY_SLOTS, 3: WEEKDAY_SLOTS, 4: WEEKDAY_SLOTS, 5: WEEKDAY_SLOTS,
    6: { 'Mañana': ['09:30', '10:30', '11:30', '12:30', '13:30'] }
  };

  /* -------------------------------------------------------
     2. Utilidades
     ------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatDuration(min) {
    if (min < 60) return min + ' min';
    var h = Math.floor(min / 60), m = min % 60;
    return h + ' h' + (m ? ' ' + m : '');
  }

  function formatPrice(s, html) {
    if (s.price === 0) return 'Incluido';
    var value = s.price + ' €';
    if (!s.from) return value;
    return html ? '<small>desde</small>' + value : 'desde ' + value;
  }

  function findService(id) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i];
    return null;
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toISODate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseISODate(value) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
    return p ? new Date(+p[1], +p[2] - 1, +p[3]) : null;
  }

  /* Pseudoaleatorio estable por fecha: los huecos "ocupados" no cambian al reabrir */
  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
  }

  /* -------------------------------------------------------
     3. Cabecera: cristal al hacer scroll + menú móvil
     ------------------------------------------------------- */
  var header = $('[data-header]');
  var burger = $('[data-burger]');
  var nav = $('#nav');

  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 12); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function setNav(open) {
    if (!burger || !nav) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('is-menu-open', open);
    root.classList.toggle('is-locked', open);
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      setNav(burger.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); burger.focus(); }
    });
    var desktop = window.matchMedia('(min-width: 901px)');
    var onBreakpoint = function () { if (desktop.matches) setNav(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
    else desktop.addListener(onBreakpoint);
  }

  /* -------------------------------------------------------
     4. Carta completa (servicios.html)
     ------------------------------------------------------- */
  var carta = $('#carta');
  if (carta) {
    carta.innerHTML = CATEGORIES.map(function (cat) {
      var items = SERVICES.filter(function (s) { return s.cat === cat.id; });
      var mins = items.map(function (s) { return s.min; });
      var paid = items.filter(function (s) { return s.price > 0; }).map(function (s) { return s.price; });
      return '' +
        '<section class="carta__group" id="' + cat.id + '" data-cat="' + cat.id + '" aria-labelledby="t-' + cat.id + '">' +
          '<div class="carta__aside">' +
            '<p class="carta__letter">' + cat.letter + ' / ' + pad(items.length) + ' servicios</p>' +
            '<h2 class="h2" id="t-' + cat.id + '">' + escapeHTML(cat.name) + '</h2>' +
            '<p>' + escapeHTML(cat.intro) + '</p>' +
            '<p class="carta__range">' + formatDuration(Math.min.apply(null, mins)) + '–' + formatDuration(Math.max.apply(null, mins)) +
              ' · desde ' + Math.min.apply(null, paid) + ' €</p>' +
          '</div>' +
          '<ul class="carta__list">' +
            items.map(function (s) {
              return '' +
                '<li class="item">' +
                  '<div class="item__main">' +
                    '<h3 class="item__name">' + escapeHTML(s.name) + '</h3>' +
                    '<p class="item__desc">' + escapeHTML(s.desc) + '</p>' +
                    '<button type="button" class="text-link item__book" data-book="' + s.id + '">' +
                      'Reservar <span class="visually-hidden">' + escapeHTML(s.name) + '</span>' +
                      '<span class="btn__arrow" aria-hidden="true">→</span></button>' +
                  '</div>' +
                  '<p class="item__time"><span class="visually-hidden">Duración: </span>' + formatDuration(s.min) + '</p>' +
                  '<p class="item__price"><span class="visually-hidden">Precio: </span>' + formatPrice(s, true) + '</p>' +
                '</li>';
            }).join('') +
          '</ul>' +
        '</section>';
    }).join('');
  }

  /* -------------------------------------------------------
     5. Filtros por categoría (carta y galería)
     ------------------------------------------------------- */
  $$('[data-filter-bar]').forEach(function (bar) {
    var target = $(bar.getAttribute('data-filter-bar'));
    if (!target) return;
    var buttons = $$('[data-filter]', bar);
    var status = $('[data-filter-status]', bar);
    var timer;

    // Recuento por categoría en cada chip
    buttons.forEach(function (b) {
      var v = b.getAttribute('data-filter');
      var unit = bar.getAttribute('data-count') || '';
      var sel = (v === 'todos' ? '[data-cat]' : '[data-cat="' + v + '"]') + (unit ? ' ' + unit : '');
      var n = $$(sel, target).length;
      var count = $('.chip__count', b);
      if (count) count.textContent = pad(n);
    });

    function apply(value, instant) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === value)); });
      var swap = function () {
        var shown = 0;
        $$('[data-cat]', target).forEach(function (el) {
          var hide = value !== 'todos' && el.getAttribute('data-cat') !== value;
          el.hidden = hide;
          if (!hide) shown++;
          if (!hide && el.hasAttribute('data-reveal')) el.classList.add('is-in');
        });
        target.classList.remove('is-fading');
        if (status) status.textContent = 'Mostrando ' + shown + (shown === 1 ? ' elemento' : ' elementos');
      };
      clearTimeout(timer);
      if (instant || reduceMotion.matches) { swap(); return; }
      target.classList.add('is-fading');
      timer = setTimeout(swap, 220);
    }

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      var value = b.getAttribute('data-filter');
      apply(value);
      if (history.replaceState) history.replaceState(null, '', value === 'todos' ? location.pathname : '#' + value);
      // Si la barra ya está fijada, vuelve al inicio del listado
      var offset = bar.offsetHeight + (header ? header.offsetHeight : 0);
      var top = target.getBoundingClientRect().top;
      if (top < offset) window.scrollTo({ top: window.scrollY + top - offset, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });

    var initial = location.hash.slice(1);
    var valid = buttons.some(function (b) { return b.getAttribute('data-filter') === initial; });
    apply(valid ? initial : 'todos', true);
  });

  /* -------------------------------------------------------
     6. Aparición suave al entrar en pantalla
     ------------------------------------------------------- */
  var revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* -------------------------------------------------------
     7. Modal de reserva
     ------------------------------------------------------- */
  var dialog = document.createElement('dialog');
  dialog.className = 'booking';
  dialog.setAttribute('aria-labelledby', 'booking-title');

  var serviceOptions = CATEGORIES.map(function (cat) {
    return '<optgroup label="' + escapeHTML(cat.name) + '">' +
      SERVICES.filter(function (s) { return s.cat === cat.id; }).map(function (s) {
        return '<option value="' + s.id + '">' + escapeHTML(s.name) + ' — ' + formatPrice(s) + '</option>';
      }).join('') + '</optgroup>';
  }).join('');

  var stylistOptions = STYLISTS.map(function (st, i) {
    return '<label class="choice"><input type="radio" name="stylist" value="' + st.id + '"' + (i === 0 ? ' checked' : '') + '>' +
      '<span class="choice__box"><span class="choice__name">' + st.name + '</span>' +
      '<span class="choice__role">' + st.role + '</span></span></label>';
  }).join('');

  dialog.innerHTML = '' +
    '<div class="booking__panel">' +
      '<header class="booking__head">' +
        '<div><p class="eyebrow">Reserva online</p><h2 class="h3" id="booking-title">Reservar cita</h2></div>' +
        '<button type="button" class="booking__close" data-close aria-label="Cerrar reserva">' +
          '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>' +
        '</button>' +
      '</header>' +

      '<form class="booking__form" novalidate>' +
        '<div class="booking__body">' +
          '<div class="field">' +
            '<label class="field__label" for="bk-service"><span class="mono">01</span> Servicio</label>' +
            '<select class="select" id="bk-service" name="service" required autofocus>' +
              '<option value="">Elige un servicio…</option>' + serviceOptions +
            '</select>' +
            '<p class="field__hint" data-service-hint>El diagnóstico previo va incluido en todos los servicios.</p>' +
          '</div>' +

          '<fieldset class="field">' +
            '<legend><span class="mono">02</span> Estilista preferido</legend>' +
            '<div class="choice-grid">' + stylistOptions + '</div>' +
          '</fieldset>' +

          '<div class="field">' +
            '<label class="field__label" for="bk-date"><span class="mono">03</span> Fecha</label>' +
            '<input class="input" type="date" id="bk-date" name="date" required aria-describedby="bk-date-hint">' +
            '<p class="field__hint" id="bk-date-hint" data-date-hint>Abrimos de martes a sábado.</p>' +
          '</div>' +

          '<fieldset class="field">' +
            '<legend><span class="mono">04</span> Franja horaria</legend>' +
            '<div data-slots><p class="slots__empty">Elige primero una fecha para ver los huecos libres.</p></div>' +
          '</fieldset>' +

          '<fieldset class="field">' +
            '<legend><span class="mono">05</span> Tus datos</legend>' +
            '<div class="field-row">' +
              '<label>Nombre<input class="input" type="text" name="name" autocomplete="given-name" required></label>' +
              '<label>Teléfono<input class="input" type="tel" name="phone" autocomplete="tel" inputmode="tel" required placeholder="Solo para confirmar"></label>' +
            '</div>' +
          '</fieldset>' +

          '<p class="form-error" role="alert" data-error></p>' +
        '</div>' +

        '<footer class="booking__foot">' +
          '<div class="summary" data-summary aria-live="polite"><strong>Sin servicio seleccionado</strong><span>Duración y precio aparecerán aquí</span></div>' +
          '<button type="submit" class="btn">Confirmar cita <span class="btn__arrow" aria-hidden="true">→</span></button>' +
        '</footer>' +
      '</form>' +

      '<div class="booking__done" data-done hidden tabindex="-1">' +
        '<span class="done__mark" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 11.5l5.5 5.5L19 5.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></span>' +
        '<h2 class="h2" data-done-title>Cita solicitada</h2>' +
        '<p>Te esperamos en el salón. Llega cinco minutos antes: empezaremos por el diagnóstico.</p>' +
        '<dl class="receipt" data-receipt></dl>' +
        '<p class="done__note">Proyecto conceptual · Demo interactiva. No se ha enviado ningún dato ni se ha reservado una cita real.</p>' +
        '<div class="done__actions">' +
          '<button type="button" class="btn" data-close>Hecho</button>' +
          '<button type="button" class="btn btn--ghost" data-restart>Reservar otra cita</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(dialog);

  var form = $('form', dialog);
  var serviceSelect = $('#bk-service', dialog);
  var dateInput = $('#bk-date', dialog);
  var dateHint = $('[data-date-hint]', dialog);
  var slotsBox = $('[data-slots]', dialog);
  var summary = $('[data-summary]', dialog);
  var errorBox = $('[data-error]', dialog);
  var donePanel = $('[data-done]', dialog);
  var receipt = $('[data-receipt]', dialog);
  var lastTrigger = null;
  var closeTimer;

  function setDateLimits() {
    var today = new Date();
    var max = new Date();
    max.setDate(today.getDate() + 60);
    dateInput.min = toISODate(today);
    dateInput.max = toISODate(max);
  }

  function renderSlots() {
    var date = parseISODate(dateInput.value);
    dateHint.classList.remove('is-warn');
    dateHint.textContent = 'Abrimos de martes a sábado.';

    if (!date) {
      slotsBox.innerHTML = '<p class="slots__empty">Elige primero una fecha para ver los huecos libres.</p>';
      return;
    }
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var max = parseISODate(dateInput.max);
    if (date < today || (max && date > max)) {
      dateHint.classList.add('is-warn');
      dateHint.textContent = 'Puedes reservar desde hoy y hasta dos meses vista.';
      slotsBox.innerHTML = '<p class="slots__empty">Fecha fuera de agenda.</p>';
      return;
    }
    var plan = SCHEDULE[date.getDay()];
    if (!plan) {
      dateHint.classList.add('is-warn');
      dateHint.textContent = 'Domingo y lunes el salón descansa. Elige de martes a sábado.';
      slotsBox.innerHTML = '<p class="slots__empty">Sin huecos este día.</p>';
      return;
    }

    var now = new Date();
    var isToday = date.getTime() === today.getTime();
    var key = dateInput.value;
    var html = Object.keys(plan).map(function (group) {
      return '<div class="slots__group"><p class="slots__label">' + group + '</p><div class="slots__list">' +
        plan[group].map(function (time) {
          var parts = time.split(':');
          var past = isToday && (+parts[0] * 60 + +parts[1]) <= (now.getHours() * 60 + now.getMinutes() + 30);
          var busy = seeded(key + time) % 4 === 0;
          var off = past || busy;
          return '<label class="slot"><input type="radio" name="slot" value="' + time + '"' + (off ? ' disabled' : '') + '>' +
            '<span>' + time + (off ? '<span class="visually-hidden"> (no disponible)</span>' : '') + '</span></label>';
        }).join('') + '</div></div>';
    }).join('');
    slotsBox.innerHTML = html;
    if (!$('input:not(:disabled)', slotsBox)) {
      slotsBox.insertAdjacentHTML('afterbegin', '<p class="slots__empty" style="margin-bottom:1rem">Agenda completa este día. Prueba con otra fecha.</p>');
    }
  }

  function updateSummary() {
    var s = findService(serviceSelect.value);
    var slot = $('input[name="slot"]:checked', slotsBox);
    var date = parseISODate(dateInput.value);
    if (!s) {
      summary.innerHTML = '<strong>Sin servicio seleccionado</strong><span>Duración y precio aparecerán aquí</span>';
      return;
    }
    var when = date && slot
      ? ' · ' + date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) + ', ' + slot.value
      : '';
    summary.innerHTML = '<strong>' + escapeHTML(s.name) + '</strong><span>' + formatDuration(s.min) + ' · ' + formatPrice(s) + when + '</span>';
  }

  function clearErrors() {
    errorBox.textContent = '';
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
  }

  function validate() {
    clearErrors();
    var problems = [];
    var first = null;
    function flag(el, msg) { if (el) el.setAttribute('aria-invalid', 'true'); problems.push(msg); if (!first) first = el; }

    if (!findService(serviceSelect.value)) flag(serviceSelect, 'elige un servicio');
    var date = parseISODate(dateInput.value);
    if (!date || !SCHEDULE[date.getDay()] || dateHint.classList.contains('is-warn')) flag(dateInput, 'indica una fecha de martes a sábado');
    else if (!$('input[name="slot"]:checked', slotsBox)) flag($('input[name="slot"]:not(:disabled)', slotsBox) || dateInput, 'selecciona una franja horaria');
    var name = form.elements.name;
    if (name.value.trim().length < 2) flag(name, 'escribe tu nombre');
    var phone = form.elements.phone;
    if (phone.value.replace(/[^\d]/g, '').length < 9) flag(phone, 'añade un teléfono válido');

    if (problems.length) {
      errorBox.textContent = 'Para continuar, ' + problems.join(', ') + '.';
      if (first) first.focus();
      return false;
    }
    return true;
  }

  function showDone() {
    var s = findService(serviceSelect.value);
    var stylist = form.elements.stylist.value;
    var st = STYLISTS.filter(function (x) { return x.id === stylist; })[0];
    var date = parseISODate(dateInput.value);
    var slot = $('input[name="slot"]:checked', slotsBox).value;
    var ref = 'LN-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    var dateLabel = date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    var rows = [
      ['Servicio', escapeHTML(s.name)],
      ['Estilista', st.id === 'indiferente' ? 'Primer hueco libre' : escapeHTML(st.name)],
      ['Fecha', dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1)],
      ['Hora', '<span class="mono">' + slot + '</span> · ' + formatDuration(s.min)],
      ['Importe', '<span class="mono">' + formatPrice(s) + '</span>'],
      ['A nombre de', escapeHTML(form.elements.name.value.trim())],
      ['Referencia', '<span class="mono">' + ref + '</span>']
    ];
    receipt.innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
    $('[data-done-title]', dialog).textContent = 'Cita solicitada, ' + form.elements.name.value.trim().split(' ')[0] + '.';
    form.hidden = true;
    donePanel.hidden = false;
    donePanel.focus();
  }

  function resetBooking(serviceId) {
    form.reset();
    clearErrors();
    form.hidden = false;
    donePanel.hidden = true;
    setDateLimits();
    if (serviceId && findService(serviceId)) serviceSelect.value = serviceId;
    renderSlots();
    updateSummary();
  }

  function openBooking(serviceId, trigger) {
    clearTimeout(closeTimer);
    lastTrigger = trigger || document.activeElement;
    if (!donePanel.hidden) {
      resetBooking(serviceId);
    } else {
      setDateLimits();
      if (serviceId && findService(serviceId)) {
        serviceSelect.value = serviceId;
        serviceSelect.removeAttribute('aria-invalid');
        updateSummary();
      }
    }
    root.classList.add('is-locked');
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    $('.booking__body', dialog).scrollTop = 0;
    // Doble rAF: garantiza que el estado inicial se pinta antes de animar
    requestAnimationFrame(function () { requestAnimationFrame(function () { dialog.classList.add('is-open'); }); });
    (serviceId ? dateInput : serviceSelect).focus();
  }

  function closeBooking() {
    if (!dialog.open) return;
    dialog.classList.remove('is-open');
    var finish = function () {
      if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
      root.classList.remove('is-locked');
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    };
    if (reduceMotion.matches) finish();
    else closeTimer = setTimeout(finish, 360);
  }

  // Eventos del modal
  serviceSelect.addEventListener('change', function () { serviceSelect.removeAttribute('aria-invalid'); updateSummary(); });
  dateInput.addEventListener('change', function () { dateInput.removeAttribute('aria-invalid'); renderSlots(); updateSummary(); });
  slotsBox.addEventListener('change', updateSummary);
  form.addEventListener('input', function (e) { if (e.target.hasAttribute('aria-invalid')) e.target.removeAttribute('aria-invalid'); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (validate()) showDone();
  });

  dialog.addEventListener('click', function (e) {
    if (e.target === dialog || e.target.closest('[data-close]')) closeBooking();
    else if (e.target.closest('[data-restart]')) { resetBooking(); serviceSelect.focus(); }
  });
  dialog.addEventListener('cancel', function (e) { e.preventDefault(); closeBooking(); });

  // Cualquier elemento con [data-book] abre el modal (data-book="id" preselecciona servicio)
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-book]');
    if (!trigger) return;
    e.preventDefault();
    setNav(false);
    openBooking(trigger.getAttribute('data-book'), trigger);
  });

  // Enlaces "#reservar" desde otras páginas abren el modal al cargar
  if (location.hash === '#reservar') openBooking('');

  resetBooking();

  /* -------------------------------------------------------
     8. Año en el pie
     ------------------------------------------------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
