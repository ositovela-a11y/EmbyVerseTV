/* Maquetas de Kinoverse. Títulos y pósters INVENTADOS (no son películas reales). Uso: <div class="mk mk-tv" data-mock="home"></div> */
(function () {
  // [título, [luz, medio, fondo], escena, personajes, tipo, año, género, calificación, frase]
  var P = [
    ['Horizonte Rojo', ['#ff6a3d', '#7a1420', '#120308'], 'sun', 1, 'Película', 2026, 'Acción', '8.4', 'El último día empieza al amanecer'],
    ['La Última Señal', ['#3fd5ff', '#163c7a', '#050a1c'], 'moon', 2, 'Serie', 2025, 'Ciencia ficción', '8.7', 'Alguien sigue escuchando'],
    ['Ciudad de Neón', ['#ff3dbb', '#4b1a8c', '#0a0418'], 'city', 1, 'Película', 2025, 'Thriller', '8.1', 'Nadie duerme en esta ciudad'],
    ['Marea Alta', ['#5ef0d0', '#0f5560', '#031417'], 'waves', 2, 'Serie', 2026, 'Drama', '8.3', 'El mar siempre regresa'],
    ['Eclipse', ['#ffd36b', '#5a3a0a', '#0c0702'], 'ring', 1, 'Película', 2024, 'Misterio', '7.9', 'Siete minutos de oscuridad'],
    ['Norte Salvaje', ['#b6e3ff', '#3b5d7a', '#0a1018'], 'peaks', 3, 'Serie', 2025, 'Aventura', '8.5', 'Sobrevivir no es suficiente'],
    ['Código Ámbar', ['#ffb03d', '#8a3a0a', '#160802'], 'grid', 1, 'Película', 2026, 'Acción', '7.8', 'Tienen 24 horas'],
    ['Jardín de Sombras', ['#9cff8a', '#1f5c2a', '#031007'], 'moon', 1, 'Serie', 2024, 'Terror', '8.0', 'No mires atrás'],
    ['El Faro', ['#fff0a8', '#2b4f8c', '#040a18'], 'beam', 1, 'Película', 2025, 'Drama', '8.6', 'Una luz para volver a casa'],
    ['Velocidad Límite', ['#ff4d4d', '#3a0a14', '#0c0204'], 'stripes', 2, 'Película', 2026, 'Acción', '7.7', 'Sin frenos. Sin reglas.'],
    ['Polvo de Estrellas', ['#c7a6ff', '#3a1a7a', '#08041a'], 'stars', 2, 'Película', 2024, 'Fantasía', '8.2', 'Un viaje más allá del cielo'],
    ['Los Guardianes', ['#7ad1ff', '#0f2f5a', '#030812'], 'peaks', 3, 'Serie', 2026, 'Aventura', '8.4', 'La frontera los necesita'],
    ['Dulce Verano', ['#ffd1e0', '#c2507a', '#2a0614'], 'sun', 2, 'Película', 2025, 'Romance', '7.6', 'El amor tiene fecha de regreso'],
    ['Profundo Azul', ['#4fb3ff', '#0a2a5a', '#020612'], 'waves', 1, 'Serie', 2025, 'Suspenso', '8.3', 'Lo que el océano esconde'],
    ['Reino de Ceniza', ['#ff8a5c', '#4a1a0a', '#0c0402'], 'peaks', 1, 'Serie', 2026, 'Fantasía', '8.8', 'Toda corona tiene un precio'],
    ['Señales del Sur', ['#ffe066', '#1a4a6a', '#030a12'], 'beam', 2, 'Película', 2024, 'Drama', '7.9', 'Hay caminos que no se olvidan'],
    ['Noche Eterna', ['#b39cff', '#1a1050', '#04020c'], 'moon', 1, 'Película', 2026, 'Terror', '7.5', 'El sol no volverá a salir'],
    ['Distrito Norte', ['#7dff8c', '#0a3a1a', '#020a04'], 'grid', 3, 'Serie', 2025, 'Crimen', '8.6', 'La ley se escribe de noche'],
    ['La Casa del Lago', ['#9fd8ff', '#244a6a', '#050c14'], 'waves', 2, 'Película', 2025, 'Drama', '8.0', 'Algunos secretos flotan'],
    ['Fuego Cruzado', ['#ff5a3d', '#5a0a0a', '#100202'], 'stripes', 2, 'Película', 2026, 'Acción', '7.8', 'Dos bandos. Un objetivo.'],
    ['Órbita Cero', ['#66e0ff', '#102a5a', '#02050f'], 'ring', 1, 'Película', 2025, 'Ciencia ficción', '8.2', 'A 400 km de casa'],
    ['Último Verano', ['#ffc27a', '#a04a2a', '#200806'], 'sun', 3, 'Serie', 2024, 'Comedia', '7.9', 'Antes de que todo cambie'],
    ['Los Infiltrados', ['#d0d0d0', '#2a2a3a', '#060608'], 'city', 2, 'Serie', 2026, 'Crimen', '8.7', 'Confía en nadie'],
    ['Cielo de Papel', ['#ffd6f0', '#6a3a8a', '#100618'], 'stars', 1, 'Película', 2025, 'Animación', '8.4', 'Para soñar en grande']
  ];
  function scene(k, c) {
    var a = c[0];
    switch (k) {
      case 'sun': return '<circle cx="50" cy="70" r="30" fill="' + a + '" opacity=".9" filter="url(#bl)"/>';
      case 'moon': return '<circle cx="70" cy="28" r="13" fill="' + a + '"/><circle cx="64" cy="25" r="12" fill="' + c[2] + '" opacity=".85"/>';
      case 'city': return '<g fill="#000" opacity=".55"><rect x="0" y="60" width="16" height="90"/><rect x="18" y="44" width="14" height="106"/><rect x="66" y="38" width="16" height="112"/><rect x="84" y="56" width="16" height="94"/></g><g fill="' + a + '" opacity=".9"><rect x="70" y="48" width="2" height="2"/><rect x="75" y="60" width="2" height="2"/><rect x="22" y="56" width="2" height="2"/><rect x="88" y="66" width="2" height="2"/><rect x="6" y="72" width="2" height="2"/></g>';
      case 'waves': return '<path d="M0 108 Q25 96 50 108 T100 108 V150 H0Z" fill="' + a + '" opacity=".35"/>';
      case 'ring': return '<circle cx="50" cy="52" r="34" fill="none" stroke="' + a + '" stroke-width="3" filter="url(#bl)"/><circle cx="50" cy="52" r="34" fill="none" stroke="' + a + '" stroke-width="1.2"/>';
      case 'peaks': return '<path d="M0 100 L22 60 L38 82 L58 40 L80 74 L100 58 V150 H0Z" fill="#000" opacity=".45"/>';
      case 'grid': return '<g stroke="' + a + '" stroke-width=".5" opacity=".5"><path d="M0 112 H100 M0 122 H100 M0 136 H100 M50 100 L0 150 M50 100 L100 150 M50 100 L28 150 M50 100 L72 150"/></g>';
      case 'beam': return '<path d="M50 40 L100 10 L100 70Z" fill="' + a + '" opacity=".35" filter="url(#bl)"/>';
      case 'stripes': return '<g fill="' + a + '" opacity=".45" filter="url(#bl)"><path d="M-10 90 L60 20 L70 20 L0 90Z"/><path d="M20 110 L90 40 L98 40 L28 110Z"/></g>';
      case 'stars': return '<g fill="#fff"><circle cx="14" cy="18" r=".7"/><circle cx="80" cy="12" r="1"/><circle cx="88" cy="40" r=".6"/><circle cx="30" cy="34" r=".8"/><circle cx="62" cy="22" r="1.3"/><circle cx="8" cy="52" r=".6"/></g>';
    }
    return '';
  }
  // Personajes en silueta con luz de borde (de frente y de perfil), niebla y destellos: estilo póster de cine
  function people(n, c, i) {
    var a = c[0], g = '', pos = n === 1 ? [[50, 1.05]] : n === 2 ? [[34, .9], [64, 1.02]] : [[50, 1.05], [22, .8], [78, .8]];
    for (var q = pos.length - 1; q >= 0; q--) {
      var x = pos[q][0], k = pos[q][1], y = 150 - 72 * k, prof = (i + q) % 3 === 1, dir = q % 2 ? -1 : 1;
      var head = prof
        ? '<path d="M-9 -10 C-2 -17 9 -14 10 -4 L12 2 L10 4 L11 8 C10 12 6 14 2 14 L-2 22 L-12 20 C-13 8 -14 -4 -9 -10Z" transform="scale(' + dir + ' 1)" fill="#04050a"/>'
        : '<path d="M-11 -2 C-11 -16 11 -16 11 -2 C11 9 6 15 0 15 C-6 15 -11 9 -11 -2Z" fill="#04050a"/><path d="M-12 -4 C-12 -18 12 -19 12 -5 C9 -12 -9 -12 -12 -4Z" fill="#04050a"/>';
      g += '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' +
        '<path d="M-30 74 C-30 34 -16 21 -6 19 L0 26 L6 19 C16 21 30 34 30 74Z" fill="#04050a"/>' + head +
        '<path d="' + (prof ? 'M10 -4 L12 2 L10 4 L11 8' : 'M9 -9 C13 -3 12 8 7 13') + ' M19 25 C26 33 29 50 30 74" fill="none" stroke="' + a + '" stroke-width="1.2" opacity=".95" filter="url(#gl)"/></g>';
    }
    return g;
  }
  function poster(i, land) {
    var p = P[i % P.length], c = p[1], id = 'g' + (i % P.length);
    var badge = p[4] === 'Serie' ? '<span class="pb">SERIE</span>' : (i % 3 === 0 ? '<span class="pb k">4K</span>' : '');
    return '<div class="pst" style="background:radial-gradient(120% 70% at 50% 30%,' + c[1] + ',' + c[2] + ' 70%);--pc:' + c[0] + '">' +
      '<svg viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice"><defs><filter id="bl"><feGaussianBlur stdDeviation="3"/></filter>' +
      '<filter id="gl"><feGaussianBlur stdDeviation=".6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<filter id="fg"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="gr' + id + '"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="' + i + '"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .07 0"/></filter>' +
      '<radialGradient id="fl' + id + '"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="' + c[0] + '" stop-opacity=".5"/><stop offset="1" stop-color="' + c[0] + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="vg' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></linearGradient></defs>' +
      scene(p[2], c) +
      '<circle cx="' + (30 + (i * 17) % 40) + '" cy="' + (36 + (i * 7) % 20) + '" r="22" fill="url(#fl' + id + ')"/>' +
      '<rect x="0" y="' + (35 + (i * 7) % 20) + '" width="100" height=".6" fill="#fff" opacity=".35" filter="url(#gl)"/>' +
      people(p[3], c, i) +
      '<ellipse cx="30" cy="132" rx="50" ry="12" fill="' + c[0] + '" opacity=".18" filter="url(#fg)"/><ellipse cx="80" cy="138" rx="40" ry="10" fill="#fff" opacity=".08" filter="url(#fg)"/>' +
      '<rect width="100" height="150" fill="url(#vg' + id + ')"/><rect width="100" height="150" filter="url(#gr' + id + ')"/></svg>' +
      badge + '<div class="tl">' + p[8] + '</div><div class="t">' + p[0] + '</div><div class="cr">' + (p[4] === 'Serie' ? 'TEMPORADA 1 · ESTRENO' : 'PRÓXIMAMENTE · SOLO EN CINES') + '</div></div>';
  }
  function info(i) { var p = P[i % P.length]; return '<div class="mk-info"><b>' + p[0] + '</b><span>' + p[5] + ' · ' + p[6] + ' · ★ ' + p[7] + '</span></div>'; }
  function card(i, extra, land, withInfo) { var c = '<div class="mk-card' + (land ? ' land' : '') + (extra || '') + '">' + poster(i, land) + '</div>';
    return withInfo ? '<div class="mk-item">' + c + info(i) + '</div>' : c; }
  function bar(tv, phone) {
    if (phone) return '<div class="mk-bar"><div class="mk-pill"><span class="on">⌂ Inicio</span><span>🎬</span><span>▤</span><span>⌕</span><span>⚙</span></div></div>';
    return '<div class="mk-bar"><div class="mk-pill"><span class="on">Inicio</span><span>Películas</span><span>Series</span><span>Sagas</span><span>Buscar</span><span>Ajustes</span></div><span class="mk-clock">9:41 p. m.</span></div>';
  }
  function hero(i, phone) {
    return '<div class="mk-hero">' + '<div class="art">' + poster(i) + '</div>' +
      '<div class="mk-kicker">' + P[i][4] + ' · Nuevo en tu servidor</div><div class="mk-title">' + P[i][0] + '</div>' +
      '<div class="mk-meta"><span>' + P[i][5] + '</span><span>' + P[i][6] + '</span><b>★ ' + P[i][7] + '</b><span class="mk-tag">4K</span><span class="mk-tag">HDR</span>' + (phone ? '' : '<span class="mk-tag">5.1</span>') + '</div>' +
      '<div class="mk-btns"><span class="mk-btn">▶ Reproducir</span><span class="mk-btn alt">＋ Mi lista</span></div></div>';
  }
  function top10(n, start) { var h = ''; for (var i = 0; i < n; i++) h += '<div><span class="n">' + (i + 1) + '</span>' + card(start + i) + '</div>'; return '<div class="mk-top">' + h + '</div>'; }
  function cont(n, start) { var h = ''; for (var i = 0; i < n; i++) h += '<div class="mk-card land">' + poster(start + i, true) + '<div class="prog"><i style="width:' + (30 + i * 17 % 60) + '%"></i></div></div>'; return '<div class="mk-cards">' + h + '</div>'; }
  var R = {
    home: function () { return '<div class="mk-in">' + bar(true) + hero(0) + '<div class="mk-row"><div class="mk-h">Top 10 películas</div>' + top10(6, 1) + '</div></div>'; },
    rows: function () { return '<div class="mk-in">' + bar(true) + '<div class="mk-row" style="padding-top:1.4em"><div class="mk-h">Continuar viendo</div>' + cont(5, 4) + '</div>' +
      '<div class="mk-row"><div class="mk-h">Sagas</div><div class="mk-cards">' + card(9, ' focus', true) + card(10, '', true) + card(11, '', true) + card(12, '', true) + '</div></div>' +
      '<div class="mk-row"><div class="mk-h">Lo último agregado</div><div class="mk-cards">' + card(13,0,0,1) + card(2,0,0,1) + card(5,0,0,1) + card(7,0,0,1) + card(8,0,0,1) + card(3,0,0,1) + card(6,0,0,1) + '</div></div></div>'; },
    phone: function () { return '<div class="mk-in">' + bar(false, true) + hero(1, true) + '<div class="mk-row"><div class="mk-h">Top 10 series</div>' + top10(4, 5) + '</div>' +
      '<div class="mk-row"><div class="mk-h">Continuar viendo</div>' + cont(3, 8) + '</div></div>'; },
    detail: function () { return '<div class="mk-in"><div class="mk-hero" style="min-height:52%;margin-top:0;padding-top:3em"><div class="art">' + poster(2) + '</div>' +
      '<div class="mk-kicker">Película</div><div class="mk-title">' + P[2][0] + '</div><div class="mk-meta"><span>2025 · 2 h 08 min</span><b>★ 8.1</b></div>' +
      '<div class="mk-chips"><span>4K</span><span>HDR</span><span>Español 5.1</span><span>Subtítulos</span></div>' +
      '<div class="mk-btns"><span class="mk-btn">▶ Continuar · 42:10</span></div></div>' +
      '<div class="mk-row"><div class="mk-h">Reparto</div><div class="mk-cast">' + ['#c98', '#8ab', '#b9c', '#9c8'].map(function (c, i) {
        return '<div><i style="background:radial-gradient(circle at 50% 38%,' + c + ' 0 22%,#333 23% 100%)"></i>' + ['A. Rivera', 'M. Soto', 'L. Vega', 'J. Mora'][i] + '</div>'; }).join('') + '</div></div>' +
      '<div class="mk-row"><div class="mk-h">Más como esta</div><div class="mk-cards">' + card(3,0,0,1) + card(6,0,0,1) + card(10,0,0,1) + card(0,0,0,1) + '</div></div></div>'; },
    player: function () { return '<div class="mk-in">' + '<div class="art" style="position:absolute;inset:0">' + poster(8) + '</div>' +
      '<div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent 45%)"></div>' +
      '<div style="position:absolute;left:2em;right:2em;bottom:2em;z-index:2"><div class="mk-title" style="font-size:2em;max-width:100%">' + P[8][0] + '</div>' +
      '<div style="height:.35em;border-radius:9px;background:rgba(255,255,255,.25);margin:.8em 0"><i style="display:block;width:38%;height:100%;border-radius:9px;background:var(--g)"></i></div>' +
      '<div class="mk-meta"><span>48:12 / 2:01:40</span><span>Audio: Español 5.1</span><span>Calidad: 1080p</span></div></div><div class="mk-skip">Saltar intro ⏭</div></div>'; }
  };
  // Para la demo en línea (eversetv.com/kino/probar y /everse/probar): mismos pósters inventados.
  window.kinoPoster = poster; window.kinoData = P;
  // Muro de carátulas que se desliza (portada de la página).
  window.kinoWall = function (el, start, n, still) {
    var h = ''; for (var i = 0; i < n; i++) h += '<div class="witem"><div class="wcard">' + poster(start + i) + '</div>' + info(start + i) + '</div>';
    el.innerHTML = still ? h : '<div class="wtrack">' + h + h + '</div>';
  };
  window.kinoMock = function (root) {
    var els = (root || document).querySelectorAll('[data-mock]');
    for (var i = 0; i < els.length; i++) { var f = R[els[i].getAttribute('data-mock')]; if (f) els[i].innerHTML = f(); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { window.kinoMock(); }); else window.kinoMock();
})();
