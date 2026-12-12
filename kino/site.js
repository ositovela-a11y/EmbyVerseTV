/* Comportamiento común de las páginas de EverseTV (Everse, Shoganyam, inicio): menú de apps, guías por pestañas y WhatsApp. */
(function () {
  // Menú «Conoce nuestras apps»: se cierra al elegir o al tocar fuera.
  var dd = document.querySelector('details.apps');
  if (dd) {
    document.addEventListener('click', function (e) { if (dd.open && !dd.contains(e.target)) dd.open = false; });
    var it = dd.querySelectorAll('.menu a');
    for (var i = 0; i < it.length; i++) it[i].addEventListener('click', function () { dd.open = false; });
  }
  // Pestañas: grupos [data-tabs] con botones [role=tab][data-t] y paneles #<prefijo>-<t>
  var groups = document.querySelectorAll('[data-tabs]');
  for (var g = 0; g < groups.length; g++) (function (box) {
    var pre = box.getAttribute('data-tabs'), tabs = box.querySelectorAll('[role=tab]');
    function pick(k, focus) {
      for (var y = 0; y < tabs.length; y++) {
        var on = tabs[y].getAttribute('data-t') === k;
        tabs[y].setAttribute('aria-selected', on ? 'true' : 'false'); tabs[y].tabIndex = on ? 0 : -1;
        var p = document.getElementById(pre + '-' + tabs[y].getAttribute('data-t')); if (p) p.hidden = !on;
        if (on && focus) tabs[y].focus();
      }
    }
    for (var z = 0; z < tabs.length; z++) {
      tabs[z].addEventListener('click', function () { pick(this.getAttribute('data-t')); });
      tabs[z].addEventListener('keydown', function (e) {
        var idx = [].indexOf.call(tabs, this);
        if (/Arrow(Right|Down)/.test(e.key)) { e.preventDefault(); pick(tabs[(idx + 1) % tabs.length].getAttribute('data-t'), true); }
        if (/Arrow(Left|Up)/.test(e.key)) { e.preventDefault(); pick(tabs[(idx + tabs.length - 1) % tabs.length].getAttribute('data-t'), true); }
      });
    }
    // En Fire TV / Android TV se abre directo la guía de TV
    var ua = navigator.userAgent;
    if (/AFT/.test(ua) && box.querySelector('[data-t=fire]')) pick('fire');
    else if (/Android TV|GoogleTV|BRAVIA/i.test(ua) && box.querySelector('[data-t=atv]')) pick('atv');
  })(groups[g]);

  // WhatsApp: el número del panel (Kinoverse) o, si no hay, el de la app principal.
  var links = document.querySelectorAll('a[data-wa]');
  if (!links.length) return;
  function phone(n) { n = String(n || '').replace(/\D/g, ''); return n.length === 10 ? '52' + n : n; }
  function setWa(n) {
    n = phone(n);
    var off = document.getElementById('wa-off');
    if (!n) { if (off) off.hidden = false; return; }
    for (var i = 0; i < links.length; i++) {
      links[i].href = 'https://wa.me/' + n + '?text=' + encodeURIComponent(links[i].getAttribute('data-wa'));
      links[i].target = '_blank'; links[i].rel = 'noopener'; links[i].removeAttribute('aria-disabled');
    }
  }
  function get(url) { return fetch(url, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  get('https://kinoverse-api.ositovela.workers.dev/v1/info').then(function (j) { if (j && j.whatsapp) return setWa(j.whatsapp); throw 0; })
    .catch(function () { return get('../config/app.json').then(function (c) { setWa(c && c.texts && c.texts['support.whatsapp']); }); })
    .catch(function () { setWa(''); });
})();
