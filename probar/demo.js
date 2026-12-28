/* Demo en línea (simulada) de Everse y Kinoverse: se ve como la app y reproduce videos de prueba gratis y legales
   (películas abiertas de la Blender Foundation, licencia Creative Commons, y señales de prueba de los fabricantes).
   Portadas y títulos INVENTADOS (no son películas reales). Uso: <body data-app="kino|everse">. */
(function () {
  var APP = document.body.getAttribute('data-app') === 'everse' ? 'everse' : 'kino';
  var NAME = APP === 'everse' ? 'Everse' : 'Kinoverse';
  var P = window.kinoData || [];
  var poster = window.kinoPoster || function () { return ''; };
  // Videos de prueba (los mismos de eversetv.com/demo/lista.m3u).
  var STREAMS = [
    { n: 'Big Buck Bunny', u: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
    { n: 'Sintel', u: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8' },
    { n: 'Tears of Steel', u: 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8' },
    { n: 'Señal de prueba', u: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8' }
  ];
  var SOURCES = APP === 'kino' ? [['emby', 'Emby'], ['jellyfin', 'Jellyfin'], ['iptv', 'IPTV']] : [['xtream', 'Usuario y contraseña'], ['m3u', 'Lista M3U']];
  var src = SOURCES[0][0];
  var srcLabel = function () { return { emby: 'Tu servidor Emby', jellyfin: 'Tu servidor Jellyfin', iptv: 'Tu lista IPTV', xtream: 'Tu proveedor', m3u: 'Tu lista M3U' }[src]; };
  var CHANNELS = [
    ['Cine', 'CINE 1', 'Película: ' + (P[0] || [''])[0], 0], ['Cine', 'CINE 2', 'Estreno: ' + (P[2] || [''])[0], 1],
    ['Deportes', 'DEP 1', 'Partido de prueba · en vivo', 2], ['Deportes', 'DEP 2', 'Resumen de la jornada', 3],
    ['Noticias', 'NOT 1', 'Noticiero de la mañana', 0], ['Infantil', 'KIDS', 'Caricaturas', 1],
    ['Música', 'MUS', 'Videos musicales', 2], ['Documentales', 'DOC', 'Naturaleza', 3]
  ];
  var EVENTS = [['8:00 PM', 'Halcones vs Leones', 'DEP 1'], ['9:30 PM', 'Tiburones vs Águilas', 'DEP 2'], ['10:00 PM', 'Gran Final · Ronda 3', 'DEP 1'], ['11:15 PM', 'Toros vs Pumas', 'DEP 2']];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var view = 'home';

  function card(i, top) {
    var p = P[i % P.length];
    var inner = '<div class="ph">' + poster(i) + '</div><div class="nm">' + esc(p[0]) + '</div><div class="sb">' + p[5] + ' · ★ ' + p[7] + '</div>';
    return '<button class="card" data-i="' + i + '">' + (top ? '<span class="n">' + top + '</span><span class="w">' + inner + '</span>' : inner) + '</button>';
  }
  function row(title, sub, ids, top) {
    return '<section class="row' + (top ? ' top10' : '') + '"><h2>' + esc(title) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</h2><div class="strip">' +
      ids.map(function (i, k) { return card(i, top ? k + 1 : 0); }).join('') + '</div></section>';
  }
  function range(a, n, step) { var r = []; for (var i = 0; i < n; i++) r.push((a + i * (step || 1)) % P.length); return r; }
  var movies = P.map(function (p, i) { return i; }).filter(function (i) { return P[i][4] === 'Película'; });
  var series = P.map(function (p, i) { return i; }).filter(function (i) { return P[i][4] === 'Serie'; });

  function sourceBar() {
    return '<div class="src">Así se ve con: ' + SOURCES.map(function (s) {
      return '<button data-src="' + s[0] + '" class="' + (s[0] === src ? 'on' : '') + '">' + s[1] + '</button>'; }).join('') + '</div>';
  }
  function home() {
    var h = P[(src.length * 3) % P.length], hi = P.indexOf(h);
    var events = '<section class="row"><h2>Eventos deportivos destacados<small>hoy</small></h2><div class="strip">' + EVENTS.map(function (e, k) {
      return '<button class="ev" data-ch="' + (k % 2 ? 3 : 2) + '"><div class="h"><span class="tm">' + e[0] + '</span><span class="lv">● EN VIVO HOY</span></div>' +
        '<div class="vs">' + esc(e[1]) + '</div><div class="ch">⚽ ' + esc(e[2]) + '</div></button>'; }).join('') + '</div></section>';
    return sourceBar() + (src === 'emby' || src === 'jellyfin' ? '' : events) +
      '<div class="hero"><div class="bg">' + poster(hi) + '</div><div class="in"><div class="kick">' + h[4] + ' nueva · ' + esc(srcLabel()) + '</div>' +
      '<h1>' + esc(h[0]) + '</h1><div class="meta"><span>' + h[5] + '</span><span>' + esc(h[6]) + '</span><b>★ ' + h[7] + '</b><span class="tag">4K</span><span class="tag">HDR</span></div>' +
      '<p>' + esc(h[8]) + '.</p><div class="btns"><button class="btn" data-play="' + hi + '">▶ Ver ahora</button><button class="btn alt" data-i="' + hi + '">Más información</button></div></div></div>' +
      row('Top 10 de la semana', '', range(3, 10, 1), true) +
      row('Top 10 películas', '', movies.slice(0, 10), true) +
      row('Top 10 series', '', series.slice(0, 10), true) +
      row('Lo más reciente agregado', srcLabel(), range(11, 12, 1)) +
      row('Continuar viendo', '', range(5, 6, 3)) +
      row('Recomendado para ti', '', range(8, 12, 5));
  }
  function grid(title, ids) { return sourceBar() + '<div class="page-h"><h1>' + title + '</h1></div><div class="grid">' + ids.map(function (i) { return card(i); }).join('') + '</div>'; }
  function search() {
    return '<div class="page-h"><h1>Buscar</h1></div><input class="search" id="q" placeholder="Escribe un título (por ejemplo: Faro, Norte, Neón)" autocomplete="off"><div class="grid" id="res">' +
      P.map(function (p, i) { return card(i); }).join('') + '</div>';
  }
  var curCh = -1;
  function live() {
    var g = '', last = '';
    CHANNELS.forEach(function (c, k) {
      if (c[0] !== last) { g += '<div class="grp">' + c[0] + '</div>'; last = c[0]; }
      g += '<button data-ch="' + k + '" class="' + (k === curCh ? 'on' : '') + '"><span class="lg">' + c[1] + '</span><span><div class="nn">' + c[1] + ' · ' + esc(c[0]) + '</div><div class="pr">Ahora: ' + esc(c[2]) + '</div></span></button>';
    });
    return '<div class="live"><div class="chs">' + g + '</div><div class="tvbox"><video id="tv" controls playsinline muted></video>' +
      '<div class="epg" id="epg"><b>Elige un canal</b> de la lista. En la demo cada canal muestra un video de prueba libre; con tu lista o servidor verás tus canales.</div></div></div>';
  }

  function render() {
    stopVideo($('#tv'));
    $('.main').innerHTML = view === 'home' ? home() : view === 'live' ? live() : view === 'movies' ? grid('Películas', movies.concat(movies)) :
      view === 'series' ? grid('Series', series.concat(series)) : search();
    document.querySelectorAll('.rail button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === view); });
    $('.main').scrollTop = 0;
    var q = $('#q');
    if (q) q.addEventListener('input', function () {
      var t = q.value.trim().toLowerCase();
      $('#res').innerHTML = P.map(function (p, i) { return i; }).filter(function (i) { return !t || P[i][0].toLowerCase().indexOf(t) >= 0 || P[i][6].toLowerCase().indexOf(t) >= 0; })
        .map(function (i) { return card(i); }).join('') || '<p style="color:var(--tx2)">Sin resultados en la demo.</p>';
    });
  }

  // ---------- reproducción (HLS con hls.js; Safari lo reproduce directo)
  var hlsLib = null;
  function loadHls(cb) {
    if (window.Hls) return cb();
    if (hlsLib) return hlsLib.push(cb);
    hlsLib = [cb];
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js';
    s.onload = function () { hlsLib.forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }
  function playIn(video, url) {
    if (!video) return;
    stopVideo(video);
    if (video.canPlayType('application/vnd.apple.mpegurl')) { video.src = url; video.play().catch(function () {}); return; }
    loadHls(function () {
      if (!window.Hls || !window.Hls.isSupported()) { video.src = url; return; }
      var h = new window.Hls({ maxBufferLength: 20 }); h.loadSource(url); h.attachMedia(video);
      h.on(window.Hls.Events.MANIFEST_PARSED, function () { video.play().catch(function () {}); });
      video._hls = h;
    });
  }
  function stopVideo(v) { if (!v) return; if (v._hls) { v._hls.destroy(); v._hls = null; } v.removeAttribute('src'); try { v.load(); } catch (e) {} }

  var ov = document.createElement('div'); ov.className = 'ov hide'; document.body.appendChild(ov);
  function closeOv() { stopVideo($('video', ov)); ov.classList.add('hide'); ov.innerHTML = ''; }
  function detail(i) {
    var p = P[i];
    ov.innerHTML = '<div class="sheet"><button class="x" data-close>✕</button><div class="ph">' + poster(i) + '</div><div><div class="kick">' + p[4] + ' · ' + esc(srcLabel()) + '</div>' +
      '<h2>' + esc(p[0]) + '</h2><div class="meta"><span>' + p[5] + '</span><span>' + esc(p[6]) + '</span><b>★ ' + p[7] + '</b>' + (p[4] === 'Serie' ? '<span>1 temporada · 8 episodios</span>' : '<span>1 h 58 min</span>') + '</div>' +
      '<div class="chips"><span>4K</span><span>HDR</span><span>Español 5.1</span><span>Subtítulos</span>' + (APP === 'kino' && src !== 'iptv' ? '<span>Saltar intro</span>' : '') + '</div>' +
      '<p>' + esc(p[8]) + '. Una historia de demostración: en la app verás aquí la sinopsis, el reparto y más títulos parecidos de tu servidor o tu lista.</p>' +
      '<div class="btns"><button class="btn" data-play="' + i + '">▶ Ver ahora</button><button class="btn alt" data-close>＋ Mi lista</button></div>' +
      '<div class="note">Demostración: la portada y el título son inventados. Al reproducir verás una película libre de prueba (Creative Commons).</div></div></div>';
    ov.classList.remove('hide');
  }
  function player(i) {
    var s = STREAMS[i % 3];
    ov.innerHTML = '<div class="pl"><button class="x" data-close style="z-index:3">✕</button><video controls playsinline autoplay></video>' +
      '<div class="cap">Reproduciendo «' + esc(s.n) + '» (película libre de la Blender Foundation, CC BY) en lugar de «' + esc(P[i][0]) + '».</div></div>';
    ov.classList.remove('hide');
    playIn($('video', ov), s.u);
  }
  function channel(k) {
    curCh = k;
    document.querySelectorAll('.chs button').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-ch') === k); });
    var c = CHANNELS[k], s = STREAMS[c[3]];
    var v = $('#tv'); v.muted = false;
    playIn(v, s.u);
    $('#epg').innerHTML = '<b>' + c[1] + ' · ' + esc(c[0]) + '</b><br>Ahora: ' + esc(c[2]) + '<br><span style="font-size:12px">Demo: se ve «' + esc(s.n) + '», un video de prueba libre. Si un canal se corta, la app lo reconecta sola.</span>';
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var c = t.closest('[data-close]'); if (c || t === ov) { closeOv(); return; }
    var pl = t.closest('[data-play]'); if (pl) { player(+pl.getAttribute('data-play')); return; }
    var cd = t.closest('[data-i]'); if (cd) { detail(+cd.getAttribute('data-i')); return; }
    var v = t.closest('.rail [data-v]'); if (v) { view = v.getAttribute('data-v'); render(); return; }
    var s = t.closest('[data-src]'); if (s) { src = s.getAttribute('data-src'); render(); return; }
    var ch = t.closest('[data-ch]');
    if (ch) { if (view !== 'live') { view = 'live'; render(); } channel(+ch.getAttribute('data-ch')); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeOv(); });

  // Estructura
  var dl = APP === 'everse' ? '../#instalar' : '../#instalar';
  document.body.insertAdjacentHTML('afterbegin',
    '<div class="demo-top"><span><b>Prueba ' + NAME + ' en línea</b><span class="long"> · demostración con contenido de prueba gratis y legal</span></span><a href="' + dl + '">Descargar la app</a></div>' +
    '<div class="app"><nav class="rail"><div class="logo">' + NAME[0] + '</div>' +
    [['home', '⌂', 'Inicio'], ['live', '📺', 'TV en vivo'], ['movies', '🎬', 'Películas'], ['series', '▤', 'Series'], ['search', '⌕', 'Buscar']].map(function (x) {
      return '<button data-v="' + x[0] + '"><span class="i">' + x[1] + '</span>' + x[2] + '</button>'; }).join('') +
    '</nav><main class="main"></main></div>');
  render();
})();
