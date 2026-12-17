/* Preliminaries page: interactive forecast chart */
(function () {
  'use strict';
  var rng = document.getElementById('rng'), box = document.getElementById('chartbox');
  if (!rng) return;
  var past = [42, 46, 45, 52, 55, 54, 61, 64];

  function draw() {
    var s = +rng.value, W = 560, H = 250;
    var x = function (i) { return 45 + i * (W - 70) / 11; };
    var y = function (v) { return H - 35 - (v - 30) * (H - 70) / 80; };
    var f = [1, 2, 3, 4].map(function (k) { return 64 + s * k; });
    var b = [1, 2, 3, 4].map(function (k) { return 2 + k * 3; });
    var o = '<line x1="40" y1="215" x2="545" y2="215" stroke="#2F3A52" stroke-width="3" stroke-linecap="round"/>';
    past.forEach(function (v, i) {
      o += '<rect class="cb" style="--i:' + i + '" x="' + (x(i) - 12) + '" y="' + y(v) + '" width="24" height="' + (215 - y(v)) + '" rx="5" fill="#A9BED0" stroke="#2F3A52" stroke-width="2.5"/>';
    });
    var up = f.map(function (v, k) { return x(8 + k) + ',' + y(v + b[k]); });
    var lo = f.map(function (v, k) { return x(8 + k) + ',' + y(v - b[k]); }).reverse();
    o += '<polygon class="band" points="' + x(7) + ',' + y(64) + ' ' + up.join(' ') + ' ' + lo.join(' ') + '" fill="#C9C3E0" opacity=".8" stroke="#2F3A52" stroke-width="2"/>';
    o += '<polyline class="fl" pathLength="1" points="' + x(7) + ',' + y(64) + ' ' + f.map(function (v, k) { return x(8 + k) + ',' + y(v); }).join(' ') + '" fill="none" stroke="#C98B84" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    o += '<text x="' + (x(0) - 12) + '" y="240" font-size="13" font-weight="700" fill="#2F3A52">Past months</text><text x="' + (x(8) - 12) + '" y="240" font-size="13" font-weight="700" fill="#2F3A52">Forecast</text>';
    var c = document.getElementById('chart');
    c.innerHTML = o;
    c.setAttribute('aria-label', 'Bars show eight months of past sales ending at 64 units. A line forecasts ' + f[3] + ' units in month 12.');
    document.getElementById('rv').textContent = s;
    document.getElementById('read').textContent = 'Forecast for month 12: about ' + f[3] + ' units, give or take ' + b[3] + '.';
  }
  rng.addEventListener('input', draw);
  draw();

  /* animate the chart when it scrolls into view */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { box.classList.add('in'); io.disconnect(); } });
    }, { threshold: .3 });
    io.observe(box);
  } else { box.classList.add('in'); }
})();
