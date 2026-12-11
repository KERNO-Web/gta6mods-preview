// gtavimods v4 — переход карточка → мод и сборка шапки мода. Грузится в <head> (синхронно), чтобы pagereveal
// был пойман до первой отрисовки. Данные: data-page у тега script ('index' | 'mod').
//
// Как устроено. Раньше летел снимок рамки карточки, а снимок шапки мода (кадр + затемнение) подменял его, когда
// кадр успевал декодироваться, — отсюда «затемнение позже кадра». Теперь новая страница целиком — один снимок:
// окно растёт из рамки кликнутой карточки до всего экрана, и стартует оно только после decode() кадра шапки.
(function () {
  var root = document.documentElement;
  var page = document.currentScript && document.currentScript.dataset.page;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.22, 1, .36, 1)'; // --ease: одна кривая проекта
  var EASE_WIN = EASE;
  var D_WIN = 900;
  // уход: запомнить рамку кликнутой карточки в координатах окна
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-mod]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    // первый экран: окно растёт из большого кадра, по какому бы названию ни кликнули
    var main = a.closest('.ha');
    var fr = main ? main.querySelector('.ha-frame') : a.querySelector('.card-fr');
    if (!fr) return;
    var r = fr.getBoundingClientRect();
    var rad = parseFloat(getComputedStyle(fr).borderTopLeftRadius) || 12;
    // где нарисована сама картинка (object-fit: cover может выходить за рамку): по ней совпадёт кадр шапки мода
    var im = null, ir = r;
    [].slice.call(fr.querySelectorAll('img')).some(function (i) { var cs = getComputedStyle(i); if (i.offsetWidth && cs.display !== 'none' && cs.opacity !== '0') { im = i; return true; } });
    if (im && im.naturalWidth) {
      // по рамке самой картинки, а не рамки: при наведении она приближена (scale 1.04), кадр мода должен лечь на неё
      var b = im.getBoundingClientRect();
      var k = Math.max(b.width / im.naturalWidth, b.height / im.naturalHeight);
      var pw = im.naturalWidth * k, ph = im.naturalHeight * k;
      ir = { left: b.left + (b.width - pw) / 2, top: b.top + (b.height - ph) / 2, width: pw, height: ph };
    }
    try { sessionStorage.setItem('vt-rect', JSON.stringify({ x: r.left, y: r.top, w: r.width, h: r.height, ix: ir.left, iy: ir.top, iw: ir.width, ih: ir.height, rad: rad, vw: innerWidth, vh: innerHeight, t: Date.now(), href: a.href })); } catch (err) {}
  }, true);

  if (page === 'index') {
    // вернулись на главную переходом: первый экран показывается сразу, без вступления (theme.js его не запустит)
    addEventListener('pagereveal', function (e) {
      if (!e.viewTransition) return;
      root.classList.remove('wait');
    });
    return;
  }
  if (page !== 'mod') return;

  // шапка мода прячется до готовности кадра; страховка — 2,5 с
  root.classList.add('hp-wait');
  var started = false;
  function go() {
    if (started) return;
    started = true;
    root.classList.remove('hp-wait');
    root.classList.add('hp-go');
  }
  setTimeout(go, 2500);
  function heroReady(max) {
    var imgs = [].slice.call(document.querySelectorAll('.m-hero .hero-pic img'));
    var all = Promise.all(imgs.map(function (i) { return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); }));
    return Promise.race([all, new Promise(function (r) { setTimeout(r, max); })]);
  }

  function readRect() {
    var s = null;
    try { s = JSON.parse(sessionStorage.getItem('vt-rect')); sessionStorage.removeItem('vt-rect'); } catch (err) {}
    if (!s || Date.now() - s.t > 6000 || s.href !== location.href) return null;
    if (Math.abs(s.vw - innerWidth) > 2 || Math.abs(s.vh - innerHeight) > 120) return null;
    var nav = window.navigation && navigation.activation;
    if (nav && nav.navigationType && nav.navigationType !== 'push') return null;
    return s;
  }

  function finishHolds() {
    document.getAnimations().forEach(function (a) {
      var pe = a.effect && a.effect.pseudoElement;
      if (pe && pe.indexOf('::view-transition') === 0 && a instanceof CSSAnimation) a.finish();
    });
  }

  // Где на новой странице лежит картинка шапки (object-fit: cover может выходить за края шапки).
  // Окно не просто маска поверх неподвижной страницы: вся новая страница уменьшена так, что её кадр
  // совпадает с картинкой кликнутой карточки пиксель в пиксель, и растёт до натурального размера.
  // Раньше в рамке карточки на старте подменялась картинка (крупный кусок кадра шапки вместо всей картинки,
  // темнее, другим кадрированием) и всё это проявлялось полупрозрачно поверх старой — это и было «моргание».
  function heroMap(s) {
    var hero = document.querySelector('.m-hero');
    // логотип вписан, а не обрезан (fit), или кадра нет вовсе (blank): совмещать не с чем, окно просто растёт из рамки
    if (!hero || hero.querySelector('.hero-pic.fit, .hero-pic.blank')) return null;
    var hr = hero.getBoundingClientRect();
    var img = hero.querySelector('.hero-pic img');
    var iw = (img && (img.naturalWidth || +img.getAttribute('width'))) || 16;
    var ih = (img && (img.naturalHeight || +img.getAttribute('height'))) || 9;
    var k = Math.max(hr.width / iw, hr.height / ih); // cover
    var pw = iw * k, ph = ih * k;
    var px = hr.left + (hr.width - pw) / 2, py = hr.top + (hr.height - ph) / 2;
    // масштаб страницы, при котором кадр шапки ляжет на картинку источника
    var siw = s.iw || s.w, six = s.ix == null ? s.x : s.ix, siy = s.iy == null ? s.y : s.iy;
    var sc = siw / pw;
    var tx = six - px * sc, ty = siy - py * sc;
    // окно на старте: шапка ∩ рамка карточки, в координатах новой страницы
    var l = Math.max(hr.left, (s.x - tx) / sc), t = Math.max(hr.top, (s.y - ty) / sc);
    var r = Math.min(hr.right, (s.x + s.w - tx) / sc), b = Math.min(hr.bottom, (s.y + s.h - ty) / sc);
    if (!(sc > 0) || r <= l || b <= t) return null;
    return { sc: sc, tx: tx, ty: ty, l: l, t: t, r: r, b: b };
  }

  function openWindow(vt, s) {
    var vw = innerWidth, vh = innerHeight;
    var from = 'inset(' + s.y + 'px ' + (vw - s.x - s.w) + 'px ' + (vh - s.y - s.h) + 'px ' + s.x + 'px round ' + s.rad + 'px)';
    root.style.setProperty('--vt-clip', from);
    root.classList.add('vt-open');
    vt.ready.then(function () { return heroReady(700); }).then(function () {
      go(); // внутри окна живая страница: текст поднимается
      var NEW = '::view-transition-new(root)', OLD = '::view-transition-old(root)';
      var m = heroMap(s);
      var opt = { duration: D_WIN, easing: EASE_WIN, fill: 'forwards', pseudoElement: NEW };
      var win;
      if (m) {
        var rad = s.rad / m.sc;
        var clip0 = 'inset(' + m.t + 'px ' + (vw - m.r) + 'px ' + (vh - m.b) + 'px ' + m.l + 'px round ' + rad + 'px)';
        win = root.animate({
          transformOrigin: ['0 0', '0 0'],
          transform: ['translate(' + m.tx + 'px, ' + m.ty + 'px) scale(' + m.sc + ')', 'translate(0px, 0px) scale(1)'],
          clipPath: [clip0, 'inset(0px 0px 0px 0px round 0px)'],
        }, opt);
      } else {
        win = root.animate({ clipPath: [from, 'inset(0px 0px 0px 0px round 0px)'] }, opt);
      }
      // кадр тот же, что в карточке, поэтому проявление короткое: меняется только тон (затемнение шапки).
      // Длинное нельзя: окно на сильной ease-out за первые 100 мс проходит треть пути, и полупрозрачное
      // большое окно ложится на каталог двойной экспозицией
      root.animate({ opacity: [0, 1] }, { duration: m ? 90 : 160, easing: 'linear', fill: 'forwards', pseudoElement: NEW });
      root.animate({ opacity: [1, 0.35], transform: ['none', 'scale(.96)'] }, { duration: D_WIN, easing: EASE, fill: 'forwards', pseudoElement: OLD });
      // шапка сайта меняется вместе с окном, а не в момент клика: раньше она перекрашивалась под кадр
      // ещё над старой страницей (днём светлый текст на светлом фоне — шапка пропадала)
      var top = { duration: D_WIN * 0.45, delay: D_WIN * 0.1, easing: 'ease', fill: 'both' };
      top.pseudoElement = '::view-transition-old(top)';
      root.animate({ opacity: [1, 0] }, top);
      top = Object.assign({}, top, { pseudoElement: '::view-transition-new(top)' });
      root.animate({ opacity: [0, 1] }, top);
      return win.finished;
    }).then(finishHolds, function () { root.classList.remove('vt-open'); go(); finishHolds(); });
  }

  addEventListener('pagereveal', function (e) {
    var vt = e.viewTransition;
    var s = vt && !reduce ? readRect() : null;
    if (s) { openWindow(vt, s); return; }
    heroReady(1200).then(go);
  });
  // браузер без pagereveal
  if (!('onpagereveal' in window)) document.addEventListener('DOMContentLoaded', function () { heroReady(1200).then(go); });
})();
