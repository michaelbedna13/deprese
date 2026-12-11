/* Kruhová místnost.
   Třináct desek stojí po obvodu. Místnost se otáčí, divák stojí uprostřed.
   Ovládání: tažení, kolečko, šipky, Tab. Deska vepředu se otevře kliknutím. */

(function () {
  'use strict';

  var room   = document.getElementById('room');
  var stage  = document.getElementById('stage');
  var plates = Array.prototype.slice.call(document.querySelectorAll('.plate'));
  var pozice = document.getElementById('pozice');
  var karta  = document.getElementById('karta');
  var telo   = document.getElementById('karta-telo');
  var obsah  = document.getElementById('obsah');

  if (!room || !plates.length) return;

  var POCET = plates.length;
  var KROK  = 360 / POCET;
  var tichy = window.matchMedia('(prefers-reduced-motion: reduce)');

  var rot = 0;        /* kde místnost je */
  var cil = 0;        /* kam se otáčí */
  var index = 0;
  var bezi = false;

  /* --- rozměry podle okna ------------------------------------------- */

  function rozmery() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var R = Math.max(250, Math.min(480, w * 0.34));
    var rozestup = (2 * Math.PI * R) / POCET;
    var sirka = Math.max(92, Math.min(250, rozestup * 0.78));
    var vyska = Math.max(150, Math.min(300, h * 0.30));

    var s = document.documentElement.style;
    s.setProperty('--step', KROK.toFixed(4) + 'deg');
    s.setProperty('--R', R + 'px');
    s.setProperty('--plate-w', Math.round(sirka) + 'px');
    s.setProperty('--plate-h', Math.round(vyska) + 'px');
  }

  /* --- vykreslení ----------------------------------------------------- */

  function uhelDesky(i) {
    var a = (i * KROK + rot) % 360;
    if (a > 180) a -= 360;
    if (a < -180) a += 360;
    return a;
  }

  function vykresli() {
    stage.style.setProperty('--rot', rot.toFixed(2) + 'deg');

    var nejbliz = 0;
    var nejmin = 999;

    for (var i = 0; i < POCET; i++) {
      var a = uhelDesky(i);
      var abs = Math.abs(a);
      if (abs < nejmin) { nejmin = abs; nejbliz = i; }

      var blizkost = Math.max(0, 1 - abs / 95);
      var svetlo = blizkost * blizkost;
      var p = plates[i];
      p.style.setProperty('--lit-o', (0.05 + 0.95 * svetlo).toFixed(3));
      p.style.setProperty('--lit-b', ((1 - blizkost) * 3).toFixed(2) + 'px');
      p.setAttribute('aria-current', abs < KROK / 2 ? 'true' : 'false');
    }

    if (nejbliz !== index) {
      plates[index].classList.remove('is-front');
      index = nejbliz;
      plates[index].classList.add('is-front');
    }
    if (pozice) pozice.textContent = dvojcislo(index + 1) + ' / ' + dvojcislo(POCET);
  }

  function dvojcislo(n) { return (n < 10 ? '0' : '') + n; }

  /* --- pohyb ----------------------------------------------------------- */

  function krok() {
    var rozdil = cil - rot;
    if (Math.abs(rozdil) < 0.02) {
      rot = cil;
      bezi = false;
      vykresli();
      return;
    }
    rot += rozdil * 0.14;
    vykresli();
    requestAnimationFrame(krok);
  }

  function rozjed() {
    if (tichy.matches) { rot = cil; vykresli(); return; }
    if (!bezi) { bezi = true; requestAnimationFrame(krok); }
  }

  function jdiNa(i) {
    i = ((i % POCET) + POCET) % POCET;
    var chci = -i * KROK;
    /* najdi nejbližší otočku, ať se místnost netočí přes celý kruh */
    while (chci - cil > 180) chci -= 360;
    while (chci - cil < -180) chci += 360;
    cil = chci;
    rozjed();
  }

  /* --- tažení ------------------------------------------------------------ */

  var tahne = false, zX = 0, zRot = 0, posledni = 0;

  room.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.plate') && e.pointerType !== 'touch') { /* klik necháme projít */ }
    tahne = true;
    zX = e.clientX;
    zRot = rot;
    posledni = 0;
    room.classList.add('is-dragging');
    room.setPointerCapture(e.pointerId);
  });

  room.addEventListener('pointermove', function (e) {
    if (!tahne) return;
    posledni = e.clientX - zX;
    rot = zRot + posledni * 0.22;
    cil = rot;
    vykresli();
  });

  function pustil() {
    if (!tahne) return;
    tahne = false;
    room.classList.remove('is-dragging');
    jdiNa(Math.round(-rot / KROK));
  }
  room.addEventListener('pointerup', pustil);
  room.addEventListener('pointercancel', pustil);

  /* --- kolečko ------------------------------------------------------------ */

  var hodiny = null;
  room.addEventListener('wheel', function (e) {
    e.preventDefault();
    var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    rot -= d * 0.12;
    cil = rot;
    vykresli();
    clearTimeout(hodiny);
    hodiny = setTimeout(function () { jdiNa(Math.round(-rot / KROK)); }, 110);
  }, { passive: false });

  /* --- klávesy ------------------------------------------------------------- */

  document.addEventListener('keydown', function (e) {
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); jdiNa(index + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); jdiNa(index - 1); }
    else if (e.key === 'Home') { e.preventDefault(); jdiNa(0); }
    else if (e.key === 'End') { e.preventDefault(); jdiNa(POCET - 1); }
  });

  /* --- desky ---------------------------------------------------------------- */

  plates.forEach(function (p, i) {
    p.addEventListener('click', function () {
      if (Math.abs(posledni) > 6) { posledni = 0; return; }
      if (i === index) otevriTema(i); else jdiNa(i);
    });
    p.addEventListener('focus', function () { if (i !== index) jdiNa(i); });
  });

  /* --- karty ------------------------------------------------------------------ */

  function otevriTema(i) {
    var clanek = obsah.children[i];
    if (!clanek) return;
    telo.innerHTML = '<h2>' + clanek.dataset.nazev + '</h2>' + clanek.innerHTML;
    karta.showModal();
  }

  document.querySelectorAll('[data-zavri]').forEach(function (b) {
    b.addEventListener('click', function () { b.closest('dialog').close(); });
  });

  var tlPomoc = document.querySelector('[data-otevri-pomoc]');
  if (tlPomoc) tlPomoc.addEventListener('click', function () { document.getElementById('pomoc').showModal(); });

  var tlSeznam = document.querySelector('[data-otevri-seznam]');
  var seznam = document.getElementById('seznam');
  if (tlSeznam) tlSeznam.addEventListener('click', function () { seznam.showModal(); });

  if (seznam) {
    seznam.querySelectorAll('[data-jdi]').forEach(function (b) {
      b.addEventListener('click', function () {
        seznam.close();
        jdiNa(parseInt(b.dataset.jdi, 10));
      });
    });
  }

  /* zavření kliknutím mimo obsah */
  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  });

  /* --- start -------------------------------------------------------------------- */

  window.addEventListener('resize', function () { rozmery(); vykresli(); });
  rozmery();
  plates[0].classList.add('is-front');
  vykresli();
})();
