
//MENU
// define all UI variable
const navToggler = document.querySelector('.nav__toggler');
const navMenu = document.querySelector('.nav-k__menu');
const navLinks = document.querySelectorAll('.nav-k__menu a');
const bodybg = document.querySelector('body');

// load all event listners
allEventListners();

// functions of all event listners
function allEventListners() {
  // toggler icon click event
  navToggler.addEventListener('click', togglerClick);
  navToggler.addEventListener('click', bodyClick);
  // nav links click event
  navLinks.forEach( elem => elem.addEventListener('click', navLinkClick));
}

// togglerClick function
function togglerClick() {
  navToggler.classList.toggle('toggler-open');
  var open = navMenu.classList.toggle('open');
  // Estado del menú para lectores de pantalla
  navToggler.setAttribute('aria-expanded', open);
  navToggler.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

// navLinkClick function
function navLinkClick() {
  if(navMenu.classList.contains('open')) {
    navToggler.click();
  }
}

function bodyClick(){
  bodybg.classList.toggle('blur')
}

// Si se agranda la pantalla a desktop con el menú abierto, cerrarlo (quita el blur)
var desktopMq = window.matchMedia('(min-width: 60rem)');
function closeMenuOnDesktop(e) {
  if (e.matches && navMenu.classList.contains('open')) navToggler.click();
}
if (desktopMq.addEventListener) desktopMq.addEventListener('change', closeMenuOnDesktop);
else if (desktopMq.addListener) desktopMq.addListener(closeMenuOnDesktop);




// TABS
var acc = document.getElementsByClassName("accordion");
    var i;

    for (i = 0; i < acc.length; i++) {
      acc[i].addEventListener("click", function() {
        this.classList.toggle("active");
        var panel = this.nextElementSibling;
        var icon = this.querySelector("i.material-icons");

        if (panel.style.display === "block") {
          panel.style.display = "none";
          icon.innerHTML = "add";
        } else {
          panel.style.display = "block";
          icon.innerHTML = "remove";
        }
      });
    }


(function () {
  /* Ciudad industrial original, dibujada por código */
  var cv = document.getElementById('city');
  if (!cv) return; // páginas sin hero (ej. casos de estudio)
  var ctx = cv.getContext('2d');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, sky = null, layers = [], parts = [], raf = 0;
  /* Parallax: cuánto se demora cada plano respecto del scroll (más lejos = más lento) */
  var DEPTH = { sky: 0.5, layers: [0.38, 0.25, 0.12], parts: 0.2 };

  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }

  /* Paleta de la ciudad */
  var PALETTE = {
    // Paleta azul de la v1: la ciudad es el único lugar del sitio con azul
    sky: ['#07090C', '#0C1520', '#123245', '#0A0C0F'],
    glow: ['rgba(245,52,63,0.30)', 'rgba(47,123,255,0.14)', 'rgba(47,123,255,0)'],
    beams: ['rgba(245,52,63,0.07)', 'rgba(47,123,255,0.06)', 'rgba(220,235,255,0.04)'],
    layers: ['#101C28', '#0C141C', '#07090C'],
    fog: '18,50,69', fogAlpha: 0.28,
    beacon: ['#5B9BFF', '#F5343F'],
    parts: ['91,155,255', '245,52,63']
  };

  function plane() {
    var c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
    var g = c.getContext('2d'); var s = cv.width / W; g.scale(s, s);
    return { c: c, g: g };
  }

  /* Cielo y tres capas de estructuras en lienzos separados, para moverlos a distinta velocidad */
  function paintCity() {
    var P = PALETTE;
    var base = plane(), g = base.g;
    var r = rng(77);
    var grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, P.sky[0]); grad.addColorStop(0.55, P.sky[1]); grad.addColorStop(0.82, P.sky[2]); grad.addColorStop(1, P.sky[3]);
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    /* resplandor del horizonte */
    var glow = g.createRadialGradient(W * 0.72, H * 0.82, 0, W * 0.72, H * 0.82, W * 0.55);
    glow.addColorStop(0, P.glow[0]); glow.addColorStop(0.45, P.glow[1]); glow.addColorStop(1, P.glow[2]);
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    /* haces de luz */
    [[0.58, -0.22, P.beams[0]], [0.8, 0.16, P.beams[1]], [0.93, -0.1, P.beams[2]]].forEach(function (b) {
      var x = W * b[0], top = x + H * b[1];
      g.beginPath(); g.moveTo(x - 6, H * 0.86); g.lineTo(top - 70, 0); g.lineTo(top + 70, 0); g.lineTo(x + 6, H * 0.86); g.closePath();
      g.fillStyle = b[2]; g.fill();
    });
    sky = base.c; layers = [];
    var lights = ['#F5343F', '#2F7BFF', '#DCEBFF', '#F5343F', '#FFFFFF']; // rojo, azul y blanco
    /* tres capas de estructuras */
    [[0.34, P.layers[0], 0.42, 26, 70, 0.10], [0.52, P.layers[1], 0.56, 34, 96, 0.16], [0.72, P.layers[2], 0.74, 46, 130, 0.22]].forEach(function (L, li) {
      var layer = plane(); g = layer.g;
      var x = -20;
      while (x < W + 40) {
        var w = L[3] + r() * L[4];
        var h = H * (0.12 + r() * (0.5 - li * 0.1)) * (0.55 + 0.45 * Math.min(1, x / (W * 0.6) + 0.25));
        var y = H * (0.9 - li * 0.0) - h + li * H * 0.03;
        g.fillStyle = L[1];
        g.fillRect(x, y, w, H - y);
        var kind = r();
        if (kind < 0.3) { g.fillRect(x + w * 0.2, y - h * 0.12, w * 0.6, h * 0.12); g.fillRect(x + w * 0.46, y - h * 0.3, 2 + li, h * 0.2); }
        else if (kind < 0.5) { g.fillRect(x + w * 0.1, y - 8, w * 0.16, 8); g.fillRect(x + w * 0.7, y - 14, w * 0.14, 14); }
        else if (kind < 0.62) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.5, y - h * 0.14); g.lineTo(x + w, y); g.fill(); }
        /* tuberías y pasarelas */
        if (r() < 0.35) { g.fillRect(x - 14, y + h * (0.2 + r() * 0.4), w + 28, 3 + li); }
        /* ventanas y balizas */
        var n = Math.floor(w * h / 900 * (0.5 + li * 0.6));
        for (var i = 0; i < n; i++) {
          if (r() > L[5] * 2.4) continue;
          g.fillStyle = lights[Math.floor(r() * lights.length)];
          g.globalAlpha = 0.35 + r() * 0.55;
          g.fillRect(x + 4 + r() * (w - 8), y + 6 + r() * (h - 12), 1.5 + r() * (1.5 + li), 1 + r() * 2);
        }
        g.globalAlpha = 1;
        if (r() < 0.3) { g.fillStyle = li === 2 ? P.beacon[0] : P.beacon[1]; g.shadowColor = g.fillStyle; g.shadowBlur = 12; g.fillRect(x + w * 0.46, y - h * (kind < 0.3 ? 0.3 : 0.02) - 3, 3, 3); g.shadowBlur = 0; }
        x += w + r() * (10 - li * 3);
      }
      /* bruma entre capas */
      var fog = g.createLinearGradient(0, H * 0.55, 0, H);
      fog.addColorStop(0, 'rgba(' + P.fog + ',0)'); fog.addColorStop(1, 'rgba(' + P.fog + ',' + (P.fogAlpha - li * 0.08) + ')');
      g.fillStyle = fog; g.fillRect(0, H * 0.55, W, H * 0.45);
      layers.push(layer.c);
    });
  }

  function seedParts() {
    var r = rng(9); parts = []; var P = PALETTE;
    var n = Math.round(Math.min(70, W / 22));
    for (var i = 0; i < n; i++) parts.push({ x: W * (0.3 + r() * 0.7), y: r() * H, v: 6 + r() * 16, s: 0.8 + r() * 1.8, a: 0.25 + r() * 0.6, c: r() < 0.65 ? P.parts[0] : P.parts[1], p: r() * 6.28 });
  }

  function frame(t) {
    // Con el hero fuera de pantalla no se dibuja, pero el bucle sigue para retomar al volver
    var sy = still ? 0 : Math.max(0, window.scrollY || 0);
    if (sy > H) { raf = requestAnimationFrame(frame); return; }
    var s = cv.width / W;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.sky[0]; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.drawImage(sky, 0, Math.round(sy * DEPTH.sky * s));
    for (var l = 0; l < layers.length; l++) ctx.drawImage(layers[l], 0, Math.round(sy * DEPTH.layers[l] * s));
    ctx.scale(s, s);
    var py = sy * DEPTH.parts;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      var y = (still ? p.y : ((p.y - t * 0.001 * p.v) % H + H) % H) + py;
      var x = p.x + (still ? 0 : Math.sin(t * 0.0006 + p.p) * 8);
      ctx.fillStyle = 'rgba(' + p.c + ',' + (p.a * 0.25) + ')';
      ctx.beginPath(); ctx.arc(x, y, p.s * 3.2, 0, 6.3); ctx.fill();
      ctx.fillStyle = 'rgba(' + p.c + ',' + p.a + ')';
      ctx.beginPath(); ctx.arc(x, y, p.s, 0, 6.3); ctx.fill();
    }
    if (!still) raf = requestAnimationFrame(frame);
  }

  function size() {
    var box = cv.parentNode.getBoundingClientRect();
    if (!box.width || !box.height) return;
    var d = Math.min(2, window.devicePixelRatio || 1);
    W = box.width; H = box.height;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    paintCity(); seedParts();
    cancelAnimationFrame(raf); frame(0);
  }
  size();
  var timer; window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(size, 150); });
})();


// CONTADORES (experiencia.html): las cifras suben desde 0 al cargar
(function () {
  var nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  nums.forEach(function (el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    var start = null, dur = 1200;
    el.textContent = '0';
    function step(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, 300);
  });
})();


// CASOS DE ESTUDIO: imágenes y bloques aparecen con un fundido suave al entrar en pantalla, una sola vez
(function () {
  if (!document.querySelector('.case-hero')) return;
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = document.querySelectorAll(
    '.case-compare > figure, .case-gallery > figure, .case-sheet, .case-ds > div, .steps > li, .case-stats > div, .case-columns > .case-list, .swatch-row > li, .ds-group, .flow-map__item'
  );
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach(function (el) {
    // Escalonado entre hermanos (máx. 3 pasos) para que una fila no aparezca de golpe
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = Math.min(i, 3) * 90 + 'ms';
    el.classList.add('reveal');
    io.observe(el);
  });
})();


// RECORRIDO FIJO (.pay-flow): en escritorio la sección queda fija y la fila avanza de lado al bajar.
// En móvil, con "reducir movimiento" o sin JS, la fila es un carrusel con scroll lateral.
(function () {
  var flows = document.querySelectorAll('.pay-flow');
  if (!flows.length) return;
  var wide = window.matchMedia('(min-width: 64rem) and (min-height: 40rem)');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  flows.forEach(function (flow) {
    var track = flow.querySelector('.pay-flow__track');
    var bar = flow.querySelector('.pay-flow__bar');
    var dist = 0;

    function layout() {
      var on = wide.matches && !still.matches;
      flow.classList.toggle('is-pinned', on);
      track.style.transform = '';
      flow.style.height = '';
      if (!on) return;
      // Recorrido lateral = lo que la fila se pasa del ancho de la ventana
      // + margen derecho: el último paso no queda pegado al borde
      dist = Math.max(0, track.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(track).paddingLeft));
      flow.style.height = (window.innerHeight + dist) + 'px';
      update();
    }

    function update() {
      if (!flow.classList.contains('is-pinned')) return;
      var top = flow.getBoundingClientRect().top;
      var p = dist ? Math.min(1, Math.max(0, -top / dist)) : 0;
      track.style.transform = 'translateX(' + (-p * dist) + 'px)';
      if (bar) bar.style.setProperty('--progress', p);
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    var timer;
    window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(layout, 150); });
    window.addEventListener('load', layout);
    layout();
  });
})();
