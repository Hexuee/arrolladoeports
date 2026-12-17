/* ITC-C506 ePortfolio - behavior (plain JavaScript, no libraries) */
(function () {
  'use strict';
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };

  /* 1. Falling sakura petals */
  var petals = $('.petals');
  if (petals && !rm) {
    for (var i = 0; i < 20; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      p.style.left = Math.random() * 100 + '%';
      p.style.setProperty('--s', (10 + Math.random() * 12) + 'px');
      p.style.setProperty('--d', (12 + Math.random() * 14) + 's');
      p.style.setProperty('--w', (Math.random() * 120 - 60) + 'px');
      p.style.animationDelay = (-Math.random() * 20) + 's';
      petals.appendChild(p);
    }
  }

  /* 2. Sparkle burst around a clicked element */
  function burst(el) {
    if (rm) return;
    var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (var i = 0; i < 14; i++) {
      var s = document.createElement('i'), a = Math.PI * 2 * i / 14, d = 60 + Math.random() * 70;
      s.className = 'spark';
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px');
      s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      document.body.appendChild(s);
      setTimeout(function (n) { n.remove(); }, 900, s);
    }
  }

  /* 3. Hero parallax (hills move at different speeds) */
  var layers = document.querySelectorAll('.layer'), ticking = false;
  if (layers.length && !rm) {
    addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = scrollY;
        if (y < innerHeight * 1.3) {
          layers.forEach(function (l) { l.style.transform = 'translate3d(0,' + y * l.dataset.s + 'px,0)'; });
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* 4. About me flow: "Get to know me" -> box -> "My deliverables" -> three boxes */
  var knowBtn = $('#knowBtn');
  if (!knowBtn) return;
  var stage = $('#stage'), knowWrap = $('#knowWrap'), aboutBox = $('#aboutBox'), panel = $('#aboutPanel'),
      delivWrap = $('#delivWrap'), delivBtn = $('#delivBtn'), delivBox = $('#delivBox');

  function open(el)  { el.inert = false; el.classList.add('open'); }
  function close(el) { el.classList.remove('open'); el.inert = true; }
  function scrollTo(el) { el.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'center' }); }

  function showAbout(instant) {
    knowBtn.setAttribute('aria-expanded', 'true');
    close(knowWrap);
    open(aboutBox);
    setTimeout(function () { open(delivWrap); }, instant || rm ? 0 : 800);
    if (!instant) setTimeout(function () { panel.focus({ preventScroll: true }); scrollTo(panel); }, 450);
  }

  knowBtn.addEventListener('click', function () { burst(knowBtn); showAbout(false); });

  delivBtn.addEventListener('click', function () {
    var isOpen = delivBtn.getAttribute('aria-expanded') === 'true';
    delivBtn.setAttribute('aria-expanded', String(!isOpen));
    if (isOpen) { close(delivBox); return; }
    burst(delivBtn);
    open(delivBox);
    setTimeout(function () { delivBox.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'nearest' }); }, 500);
  });

  /* Coming back from a deliverables page (index.html#deliverables) opens everything at once */
  if (location.hash === '#deliverables') {
    stage.classList.add('instant');
    showAbout(true);
    delivBtn.setAttribute('aria-expanded', 'true');
    open(delivBox);
    setTimeout(function () { stage.classList.remove('instant'); $('#deliverables').scrollIntoView(); }, 60);
  }
})();
