// gtavimods v4: тема = время суток, плавная прокрутка, первый экран, карточки, страница мода, до/после.
// Начальная тема и класс .wait (прячет первый экран до шрифта и кадра) ставятся инлайн-скриптом в <head>; данные модов — mods.js.
(function () {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const page = document.body.dataset.page;
  const MODS = window.MODS || {};

  /* ---------- тема ---------- */
  const btn = document.querySelector('.time-btn');
  function label() {
    if (!btn) return;
    const night = root.dataset.theme === 'night';
    btn.setAttribute('aria-label', night ? 'Сейчас ночь. Включить день' : 'Сейчас день. Включить ночь');
    const t = btn.querySelector('.t-label');
    if (t) t.textContent = night ? 'Ночь' : 'День';
  }
  label();
  let wipeId = 0;
  function setTheme(next) {
    footLoad(next, true);
    const apply = () => { root.dataset.theme = next; label(); };
    if (reduce.matches || !document.startViewTransition) { apply(); return; }
    const id = ++wipeId;
    root.dataset.wipe = '';
    const vt = document.startViewTransition(apply);
    vt.finished.finally(() => { if (id === wipeId) delete root.dataset.wipe; });
  }
  window.gtaToggleTheme = function () {
    const next = root.dataset.theme === 'night' ? 'day' : 'night';
    try { localStorage.setItem('theme', next); } catch (e) {}
    setTheme(next);
  };
  if (btn) btn.addEventListener('click', window.gtaToggleTheme);
  /* слои подвала (небо и город) у каждой темы свои. Адрес в data-srcset: Chromium у края экрана грузит и
     скрытые display:none картинки с loading=lazy, поэтому адрес получает только тема, которая нужна.
     Своя тема — сразу (дальше обычный lazy), другая — при наведении или фокусе на кнопку темы и при переключении,
     чтобы после клика кадр был на месте */
  function footLoad(theme, eager) {
    document.querySelectorAll('.foot .is-' + theme + '[data-srcset]').forEach((i) => {
      if (eager) i.loading = 'eager';
      i.sizes = i.getAttribute('sizes') || '';
      i.srcset = i.dataset.srcset; i.src = i.dataset.src;
      i.removeAttribute('data-srcset'); i.removeAttribute('data-src');
    });
  }
  footLoad(root.dataset.theme);
  window.gtaFootLoad = footLoad;
  if (btn) {
    const warm = () => footLoad(root.dataset.theme === 'night' ? 'day' : 'night', true);
    ['pointerenter', 'focus', 'touchstart'].forEach((t) => btn.addEventListener(t, warm, { once: true, passive: true }));
  }

  /* ---------- прокрутка ----------
     Тачпад Mac листает сам (родная прокрутка: своя инерция, 120 Гц, поток композитора). Раньше Lenis сглаживал
     и его — инерция поверх инерции, страница «плывёт» и отстаёт от пальцев. Теперь Lenis сглаживает только
     колесо мыши (ступеньки по 100 px), а тачпад отдаётся браузеру. Поток событий одного жеста не переключается. */
  let lenis = null;
  if (window.Lenis && !reduce.matches) {
    let padUntil = 0;
    const isPad = (e) => {
      if (!e || e.type !== 'wheel') return false;
      const now = performance.now();
      if (now < padUntil) { padUntil = now + 160; return true; }
      const wd = e.wheelDeltaY || e.wheelDelta || 0;
      // колесо мыши: шаг wheelDelta кратен 120 (Chrome, Safari, Edge) или строки (Firefox, deltaMode 1)
      const pad = e.deltaMode === 0 && (e.deltaX !== 0 || wd === 0 || wd % 120 !== 0);
      if (pad) padUntil = now + 160;
      return pad;
    };
    lenis = new window.Lenis({
      lerp: 0.12, wheelMultiplier: 1, anchors: { offset: -88 },
      virtualScroll: (d) => {
        if (!isPad(d.event)) return true;
        if (lenis && lenis.isScrolling === 'smooth') lenis.scrollTo(window.scrollY, { immediate: true, force: true });
        return false;
      },
    });
    const loop = (t) => { lenis.raf(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  const scrollToEl = (el, done) => {
    if (lenis) lenis.scrollTo(el, { offset: -88, duration: 1.1, onComplete: done });
    else { el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); if (done) setTimeout(done, 400); }
  };

  /* ---------- шапка: сплошная, как только страницу сдвинули ---------- */
  const top = document.querySelector('.top');
  if (top) {
    const upd = () => top.classList.toggle('solid', scrollY > 8);
    addEventListener('scroll', upd, { passive: true });
    upd();
  }

  /* поиск: кнопка «Поиск» в шапке открывает окно поиска по модам (dialogs.js) на любой странице */
  window.gtaScrollTo = scrollToEl;

  /* ---------- карточки ----------
     Обложка — копия картинки из репозитория автора (mods.js, pic). Логотип (fit) вписан целиком на ровный фон,
     нет картинки — ровная заглушка с коротким названием. В подписи категория и звёзды GitHub: скачиваний и лайков пока нет. */
  const fmt = (n) => (n == null ? '' : n.toLocaleString('ru-RU'));
  const ICO = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const STAR = '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="M11.53 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.17.76a.53.53 0 0 1 .29.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.01a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .29-.9l5.17-.76a2.12 2.12 0 0 0 1.6-1.16z"/></svg>';
  const short = (m) => m.t.split(':')[0];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  window.gtaShort = short;
  function cover(m) {
    const p = window.modPic(m);
    if (!p) return `<span class="card-pic card-blank ld" aria-hidden="true"><span>${short(m)}</span></span>`;
    return `<img class="card-pic${m.fit ? ' fit' : ''}" src="${p}" alt="" width="1280" height="720" decoding="async">`;
  }
  function card(slug) {
    const m = MODS[slug];
    const st = m.src && m.src.stars;
    return `<a class="card" href="mod.html?m=${slug}" data-mod="${slug}">
      <span class="card-fr">${cover(m)}</span>
      <h3>${m.t}</h3>
      <div class="card-meta"><span>${m.c}</span><span class="n num">${st ? `<span>${STAR}<span class="sr">Звёзд на GitHub:</span>${fmt(st)}</span>` : ''}</span></div>
    </a>`;
  }
  window.gtaCard = card;
  document.querySelectorAll('[data-cards]').forEach((box) => {
    box.innerHTML = box.dataset.cards.split(',').map((s) => card(s.trim())).join('');
  });
  // число модов в подписи первого экрана — из данных
  document.querySelectorAll('[data-count]').forEach((el) => { el.textContent = Object.keys(MODS).length; });

  /* ---------- каталог: категории, сортировка и поиск по настоящему списку ----------
     Категории и числа строятся из MOD_CATS и данных; пустых категорий нет. Сетка собирается заново при каждом выборе. */
  const CATS = window.MOD_CATS || [];
  const catLabel = Object.fromEntries(CATS);
  const catsNav = document.querySelector('.cats');
  if (catsNav) {
    const n = (label) => Object.values(MODS).filter((m) => m.c === label).length;
    const all = Object.keys(MODS).length;
    catsNav.innerHTML = `<a class="cat" href="index.html#catalog" data-cat="all" aria-current="true"><span class="cat-t ink" data-text="Все">Все</span><span class="cat-n num">${all}</span></a>` +
      CATS.filter(([, l]) => n(l)).map(([s, l]) => `<a class="cat" href="index.html?cat=${s}#catalog" data-cat="${s}"><span class="cat-t ink" data-text="${l}">${l.replace(/ (и|на|в) /g, ' $1&nbsp;')}</span><span class="cat-n num">${n(l)}</span></a>`).join('');
  }
  const catGrid = document.querySelector('.catalog .grid');
  const cstate = { cat: 'all', sort: 'new', q: '' };
  const norm = (s) => String(s || '').toLowerCase().replace(/ё/g, 'е');
  window.gtaMatch = (m, slug, q) => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    const hay = norm([m.t, m.a, m.c, m.src && m.src.repo, slug].join(' '));
    return words.every((w) => hay.includes(w));
  };
  function catalogList() {
    let keys = Object.keys(MODS);
    if (cstate.cat !== 'all') keys = keys.filter((k) => MODS[k].c === catLabel[cstate.cat]);
    if (cstate.q) keys = keys.filter((k) => window.gtaMatch(MODS[k], k, cstate.q));
    const at = (k) => (MODS[k].src && MODS[k].src.at) || '';
    const stars = (k) => (MODS[k].src && MODS[k].src.stars) || 0;
    return keys.sort((a, b) => (cstate.sort === 'stars' ? stars(b) - stars(a) || at(b).localeCompare(at(a)) : at(b).localeCompare(at(a)) || stars(b) - stars(a)));
  }
  function renderCatalog() {
    if (!catGrid) return;
    const keys = catalogList();
    const h = document.getElementById('cat-t');
    if (h) h.textContent = cstate.q ? `Поиск: ${cstate.q}` : cstate.cat === 'all' ? 'Все моды' : catLabel[cstate.cat];
    catGrid.innerHTML = keys.length ? keys.map(card).join('')
      : `<div class="empty"><p class="empty-h">Ничего не нашли${cstate.q ? ` по запросу «${esc(cstate.q)}»` : ''}</p><p class="empty-t">Проверьте написание или поищите по автору. Мода нет в каталоге? Пришлите ссылку, проверим и добавим.</p><div class="empty-act"><button class="btn-line" type="button" data-reset>Сбросить поиск</button><a class="btn-line" href="submit.html">Предложить мод</a></div></div>`;
    catGrid.querySelectorAll('.card-pic').forEach((i) => { if (i.tagName === 'IMG') settle(i); });
    const r = catGrid.querySelector('[data-reset]');
    if (r) r.addEventListener('click', () => { const qi = document.getElementById('q'); if (qi) qi.value = ''; cstate.q = ''; history.replaceState(null, '', `index.html${cstate.cat !== 'all' ? `?cat=${cstate.cat}` : ''}#catalog`); window.gtaGridSwap(renderCatalog); });
  }
  // кадр проявляется, когда загрузился, а не выскакивает построчно
  const settle = (img) => { if (img.complete && img.naturalWidth) img.classList.add('ld'); else img.addEventListener('load', () => img.classList.add('ld'), { once: true }); };

  const CAT = { 'Транспорт': 'transport', 'Персонажи и одежда': 'characters', 'Скрипты и геймплей': 'scripts', 'Оружие': 'weapons', 'Исправления': 'fixes', 'Графика и ReShade': 'graphics', 'Карты и интерьеры': 'maps', 'Инструменты': 'tools' };

  /* телефон: строка категорий прокручивается внутри полей, правый край гаснет, пока есть что листать */
  const catsRow = document.querySelector('.cats');
  if (catsRow) {
    const edge = () => catsRow.classList.toggle('at-end', catsRow.scrollLeft + catsRow.clientWidth >= catsRow.scrollWidth - 2);
    catsRow.addEventListener('scroll', edge, { passive: true });
    addEventListener('resize', edge);
    edge();
  }

  /* ---------- первый экран: курсор или фокус на вкладке мода недели → в кадре его мод ----------
     Состояние одно: .is-on у вкладки (розовая линия) и у кадра. Ссылка кадра ведёт на выбранный мод. */
  const ha = document.querySelector('.ha');
  if (ha) {
    const items = [...ha.querySelectorAll('.ha-tab')];
    const frame = ha.querySelector('.ha-frame');
    const pics = [...frame.querySelectorAll('img')];
    // Смена кадра без провала: снимок прежнего кадра (с его текущим масштабом) кладётся поверх и гаснет,
    // новый под ним сразу целиком и доседает масштабом. Новый снимок ложится под ещё не погасшие,
    // поэтому быстрые переключения туда-обратно не дают ни скачка, ни фона сквозь кадр.
    let cur = 0;
    const shown = () => pics.find((p) => p.classList.contains('is-on') && getComputedStyle(p).display !== 'none');
    const pick = (i) => {
      items.forEach((a, j) => a.classList.toggle('is-on', j === i));
      if (i === cur) return;
      cur = i;
      const was = shown();
      let ghost = null;
      if (was) {
        const cs = getComputedStyle(was);
        ghost = was.cloneNode();
        ghost.className = 'ha-ghost';
        ghost.removeAttribute('fetchpriority');
        ghost.style.scale = cs.scale;
        ghost.style.transform = cs.transform;
        const older = frame.querySelector('.ha-ghost');
        // быстрый проход по вкладкам: прежние снимки догорают втрое быстрее, без тройной экспозиции
        frame.querySelectorAll('.ha-ghost').forEach((g) => g.getAnimations().forEach((a) => { a.playbackRate = 3; }));
        if (older) frame.insertBefore(ghost, older); else frame.append(ghost);
      }
      pics.forEach((p) => p.classList.toggle('is-on', Number(p.dataset.i) === i));
      frame.href = items[i].getAttribute('href');
      frame.dataset.mod = items[i].dataset.mod;
      const now = shown();
      if (now && !reduce.matches) now.animate([{ scale: 1.04 }, { scale: 1 }], { duration: 900, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      if (ghost) ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduce.matches ? 200 : 400, easing: 'ease', fill: 'forwards' })
        .finished.then(() => ghost.remove(), () => ghost.remove());
    };
    items.forEach((a, i) => {
      a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(i); });
      a.addEventListener('focus', () => pick(i));
    });
  }

  /* ---------- заливка выбранного по буквам (.ink) ----------
     Текст режется на буквы; у каждой свой слой цвета --mark (::after из data-l), который наливается снизу вверх.
     Волна идёт слева направо, общая длина не зависит от длины названия (--lt от 0 до 1). Слова не рвутся. */
  document.querySelectorAll('.ink[data-text]').forEach((el) => {
    const parts = el.textContent.split(/(\s+)/); // пробелы, в т. ч. неразрывные, остаются текстом
    const n = parts.join('').replace(/\s/g, '').length;
    let k = 0;
    el.textContent = '';
    parts.forEach((p) => {
      if (!p) return;
      if (!p.trim()) { el.append(p); return; }
      const w = document.createElement('span');
      w.className = 'ink-w';
      [...p].forEach((c) => {
        const s = document.createElement('span');
        s.className = 'ink-l';
        s.dataset.l = c;
        s.textContent = c;
        s.style.setProperty('--lt', n > 1 ? (k++ / (n - 1)).toFixed(3) : 0);
        w.append(s);
      });
      el.append(w);
    });
    el.classList.add('ink-split');
  });

  /* ---------- сортировка и категории: меняют состояние и пересобирают сетку ---------- */
  const sortSel = document.getElementById('sort-sel');
  const sortBtns = [...document.querySelectorAll('.sort button')];
  sortBtns.forEach((b, i) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    sortBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (sortSel) sortSel.selectedIndex = i;
    cstate.sort = b.dataset.sort || 'new';
    window.gtaGridSwap(renderCatalog);
  }));
  // телефон: сортировка списком — то же состояние, что у кнопок (и та же перестановка сетки)
  if (sortSel) sortSel.addEventListener('change', () => { const b = sortBtns[sortSel.selectedIndex]; if (b) b.click(); });

  /* ---------- телефон: панель каталога одной строкой ----------
     Липкая под шапкой, с волоском, когда прилипла; при прокрутке вниз уходит под шапку, вверх — возвращается.
     Пока в поле курсор, не прячется. Короткая подсказка в поле, чтобы влезла рядом с сортировкой. */
  const catHead = document.querySelector('.cat-head');
  if (catHead) {
    const narrow = matchMedia('(max-width: 900px)');
    const qi = document.getElementById('q');
    const ph = () => { if (qi && qi.dataset.short) qi.placeholder = narrow.matches ? qi.dataset.short : 'Название мода или автор'; };
    ph();
    narrow.addEventListener('change', ph);
    let lastY = scrollY, acc = 0;
    const onScroll = () => {
      const y = scrollY, dy = y - lastY;
      lastY = y;
      const stickTop = parseFloat(getComputedStyle(catHead).top) || 0;
      const tucked = catHead.classList.contains('tuck');
      const stuck = tucked || catHead.getBoundingClientRect().top <= stickTop + 1;
      catHead.classList.toggle('stuck', stuck);
      // ПК: колонка категорий длиннее строки сортировки и отлипает раньше — строку уводим вверх вместе с ней,
      // чтобы в конце каталога сортировка не висела одна под шапкой (critic-v4, п. 7)
      const side = !narrow.matches && document.querySelector('.cat-side');
      if (side) {
        const d = Math.min(0, side.getBoundingClientRect().top - (parseFloat(getComputedStyle(side).top) || 0));
        catHead.style.transform = d ? `translateY(${d}px)` : '';
      } else catHead.style.transform = '';
      if (!narrow.matches || !stuck || catHead.contains(document.activeElement) || document.activeElement === qi) { catHead.classList.remove('tuck'); acc = 0; return; }
      acc = (Math.sign(dy) === Math.sign(acc) ? acc : 0) + dy;
      if (acc > 24) catHead.classList.add('tuck');
      else if (acc < -8) catHead.classList.remove('tuck');
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  const pickCat = (a) => {
    a.parentElement.querySelectorAll('a').forEach((x) => x.removeAttribute('aria-current'));
    a.setAttribute('aria-current', 'true');
    cstate.cat = a.dataset.cat;
  };
  document.querySelectorAll('.cats a').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    if (a.hasAttribute('aria-current') && !cstate.q) return;
    pickCat(a);
    // категория сбрасывает поиск: иначе «Транспорт» с запросом из шапки легко даёт пустую сетку
    cstate.q = ''; if (q) q.value = '';
    history.replaceState(null, '', a.getAttribute('href'));
    window.gtaGridSwap(renderCatalog);
  }));
  const qs0 = new URLSearchParams(location.search);
  const catQ = qs0.get('cat');
  const catA = catQ && document.querySelector(`.cats a[data-cat="${CSS.escape(catQ)}"]`);
  if (catA) { pickCat(catA); catA.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  // поиск в колонке каталога фильтрует сетку на ходу; ?q= в адресе — «все результаты» из окна поиска
  const q = document.getElementById('q');
  if (q) {
    if (qs0.get('q')) { q.value = qs0.get('q'); cstate.q = q.value.trim(); }
    let qt = 0;
    q.addEventListener('input', () => {
      clearTimeout(qt);
      qt = setTimeout(() => {
        cstate.q = q.value.trim();
        const u = new URLSearchParams(); if (cstate.cat !== 'all') u.set('cat', cstate.cat); if (cstate.q) u.set('q', cstate.q);
        history.replaceState(null, '', `index.html${u.toString() ? `?${u}` : ''}#catalog`);
        renderCatalog();
      }, 120);
    });
    const f = document.getElementById('find');
    if (f) f.addEventListener('submit', (e) => { e.preventDefault(); q.blur(); });
  }
  if (catGrid) renderCatalog();

  /* переход карточка → мод и сборка шапки мода — в vt.js (грузится в <head>) */

  /* ---------- мод из источника (GitHub, Fluxer): откуда мод, на чём работает, цепочка установки ----------
     Паспорт: автор и источник ссылками, лицензия, звёзды, дата релиза; кнопка ведёт на релиз у автора.
     «На чём работает»: предупреждение про ПК-порт, что ещё нужно, отметки игроков по раннерам.
     «Как поставить»: шаги с заголовками (раннер → лаунчер или загрузчик → файл мода) и «Как проверить».
     Нет поля — нет строки или блока. */
  const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const dayMon = (iso) => { const [, mo, d] = iso.split('-').map(Number); return `${d} ${MON[mo - 1]}`; };
  const fullDate = (iso) => `${dayMon(iso)} ${iso.slice(0, 4)}`;
  function sourceMod(m) {
    const s = m.src, P = m.port || {};
    const host = { github: 'GitHub', fluxer: 'Fluxer' }[s.kind] || 'сайте автора';
    const repo = `https://github.com/${s.repo}`;
    const rel = s.tag ? `${repo}/releases/tag/${s.tag}` : repo;
    const ext = ' target="_blank" rel="noopener"';
    const ver = m.v || (s.tag ? s.tag.replace(/^v/, '').replace(/-/g, ' ') : '');

    // паспорт
    const pass = document.querySelector('.pass');
    const rows = [
      // автор и источник одной строкой: «joeplenty на GitHub»
      ['Автор', `<a href="https://github.com/${s.author}"${ext}>${s.author}</a> на&nbsp;<a href="${repo}"${ext}>${host}</a>`],
      ['Версия мода', m.v ? `<span class="num">${m.v}</span>` : ''],
      ['Версия игры', P.build ? `<a href="#run"><span class="num">${P.build}</span>, ПК-порт</a>` : ''],
      ['Обновлён', s.at ? `<span class="num">${fullDate(s.at)}</span>` : ''],
      ['Лицензия', s.licence ? s.licence[0].toUpperCase() + s.licence.slice(1) : ''],
      ['Звёзд на GitHub', s.kind === 'github' && s.stars != null ? `<span class="num">${fmt(s.stars)}</span>` : ''],
    ].filter((r) => r[1]);
    pass.querySelector('dl').innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    // файл релиза сайт сам скачивает и прогоняет через антивирусы (решение Сергея 11.12): блок «угроз не нашли» про файл релиза
    const av = pass.querySelector('.av');
    // ссылка на отчёт VirusTotal — только когда известен отпечаток файла (sha256 даёт сканер); без него ссылки нет
    if (av) {
      const vt = s.sha256 ? `<a href="https://www.virustotal.com/gui/file/${s.sha256}"${ext}>Отчёт VirusTotal</a>&nbsp;· ` : '';
      av.querySelector('.av-m').innerHTML = `Антивирус проверил файл ${ver ? `релиза ${ver}` : 'из репозитория'}. ${vt}<a href="check.html">Проверить свой файл</a>`;
    }
    const pill = pass.querySelector('.pill');
    pill.innerHTML = `${ICO('dl')}Скачать с ${host}`;
    pill.href = rel; pill.target = '_blank'; pill.rel = 'noopener';
    const note = pass.querySelector('.pass-note');
    note.textContent = `${ver ? `Откроется релиз ${ver}` : 'Откроется репозиторий'} на ${host}. Файл хранит автор, мы его проверяем и считаем переходы`;
    // «заберите мод» и жалоба — одной тихой строкой через точку
    const rep = pass.querySelector('.report');
    if (!s.claimed) {
      const line = document.createElement('p');
      line.className = 'pass-low';
      // аккаунтов пока нет: автор забирает мод через ту же заявку, ссылка и «я автор» уже заполнены
      line.innerHTML = `<a href="submit.html?claim=${encodeURIComponent(new URLSearchParams(location.search).get('m') || '')}">Вы автор? Заберите мод</a>&nbsp;· `;
      rep.replaceWith(line);
      line.append(rep);
    }

    // откуда описание — строкой под текстом
    const what = document.querySelector('.m-what');
    what.insertAdjacentHTML('beforeend', `<p class="m-src">Описание и установка по README автора на ${host}: <a href="${repo}"${ext}>${s.repo}</a></p>`);

    // на чём работает
    if (P.build || (P.runs && P.runs.length)) {
      const verdict = (y, n) => (y === 0 ? ['no', 'Не работает'] : y / n >= 0.75 ? ['ok', 'Работает'] : ['mid', 'Через раз']);
      const runs = (P.runs || []).slice().sort((a, b) => b[2] - a[2]);
      let h = `<h2 class="display" id="run-t">На чём работает</h2>
        <div class="port">${ICO('alert')}<div><p class="port-h">Мод для неофициального ПК-порта</p>
        <p class="port-m">GTA VI на ПК официально не вышла. Мод работает в фанатских сборках-раннерах${P.build ? ` на версии игры <span class="num">${P.build}</span>` : ''}, возможны вылеты. Раннеров и файлов игры на сайте нет.</p></div></div>`;
      if (P.needs && P.needs.length) h += `<dl class="req">${P.needs.map((d) => `<div><dt>Нужно</dt><dd><a href="mod.html?m=${d.slug}">${d.name}</a> ${d.t}</dd></div>`).join('')}</dl>`;
      if (runs.length) {
        h += `<table class="compat"><caption class="sr">Отметки игроков по раннерам</caption>
          <thead><tr><th scope="col">Раннер</th><th scope="col">Итог</th><th scope="col" class="c-n">Отметки игроков</th></tr></thead><tbody>${
          runs.map(([name, y, n]) => { const [k, t] = verdict(y, n); return `<tr data-v="${k}"><th scope="row">${name}</th><td>${t}</td><td class="c-n num">${y} из ${n}</td></tr>`; }).join('')
        }</tbody></table>
        <p class="compat-note">«Работает» отмечает игрок, который поставил мод на этот раннер. Данные на&nbsp;${fullDate(P.at)}.</p>`;
      }
      if (P.claimed && P.claimed.length) h += `<p class="compat-note">Ещё не проверяли: ${P.claimed.join(', ')}. Автор пишет, что мод работает и в них.</p>`;
      const run = document.createElement('section');
      run.className = 'run'; run.id = 'run'; run.setAttribute('aria-labelledby', 'run-t');
      run.innerHTML = h;
      what.after(run);
    }

    // скриншоты: только картинки из репозитория; нет — блока нет
    const gal = document.querySelector('.m-gal');
    if (gal) {
      if (m.shots && m.shots.length) {
        const g = gal.querySelector('.gal-main');
        g.src = m.shots[0].src; g.alt = m.shots[0].alt;
        if (m.shots.length === 1) { gal.querySelector('.thumbs').remove(); gal.querySelector('h2').textContent = 'Скриншот'; }
        g.insertAdjacentHTML('afterend', `<p class="gal-cap">Снимок из репозитория автора</p>`);
      } else gal.remove();
    }

    // цепочка установки
    const how = document.querySelector('.how');
    if (how) {
      if (!m.install) { how.remove(); return; }
      how.querySelector('.steps').innerHTML = m.install.map((st) => `<li><div><p class="st-h">${st.h}</p><p class="st-t">${st.t}</p>${
        st.map ? `<dl class="st-map">${st.map.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}${
        st.after ? `<p class="st-t">${st.after}</p>` : ''}</div></li>`).join('');
      if (m.verify) how.insertAdjacentHTML('beforeend', `<div class="verify"><h3>Как проверить, что работает</h3><p>${m.verify}</p></div>`);
    }
  }

  /* ---------- страница мода (шапку уже заполнил инлайн-скрипт) ---------- */
  if (page === 'mod') {
    const qs = new URLSearchParams(location.search);
    // неизвестный id: шапка уже сказала «Мод не найден» (инлайн-скрипт в mod.html), тело и до/после скрыты стилем
    const nf = qs.get('m') && !MODS[qs.get('m')];
    if (nf) {
      document.querySelectorAll('.m-body, #ba').forEach((e) => e.remove());
      const h = document.getElementById('sim-t');
      if (h) h.textContent = 'Моды в каталоге';
      const all = document.querySelector('[data-f-cat-link]');
      if (all) { all.textContent = 'Весь каталог'; all.removeAttribute('data-f-cat-link'); all.href = 'index.html#catalog'; }
    }
    const slug = MODS[qs.get('m')] ? qs.get('m') : 'vise';
    const m = MODS[slug];
    const set = (f, v) => document.querySelectorAll(`.m-body [data-f="${f}"]`).forEach((el) => (el.textContent = v));
    set('author', m.a); set('ver', m.v || '');
    // жалоба на этот мод: окно жалобы откроется с уже выбранным модом (dialogs.js)
    document.querySelectorAll('.pass .report').forEach((a) => { a.dataset.complaint = slug; a.href = '#complaint'; });
    if (m.src && !nf) sourceMod(m);
    // до/после — только у модов с парой кадров (поле ba); у настоящих модов её пока нет
    const ba = document.getElementById('ba');
    if (ba && (qs.get('ba') === '0' || !m.ba)) ba.remove();
    // цвет полосы до/после — средний тон кадра мода, притушенный до тёмной ступени (день чуть светлее ночи)
    const band = document.querySelector('.ba-band');
    if (band) {
      document.querySelectorAll('.ba-box img').forEach((el) => (el.src = window.modPic(m)));
      const im = new Image();
      im.src = window.modPic(m);
      im.decode().then(() => {
        const c = document.createElement('canvas'); c.width = 32; c.height = 18;
        const x = c.getContext('2d', { willReadFrequently: true });
        x.drawImage(im, 0, 0, 32, 18);
        const px = x.getImageData(0, 0, 32, 18).data;
        let r = 0, g = 0, b = 0, w = 0;
        for (let i = 0; i < px.length; i += 4) {
          const mx = Math.max(px[i], px[i + 1], px[i + 2]), mn = Math.min(px[i], px[i + 1], px[i + 2]);
          const sat = (mx - mn) / 255, k = 0.03 + sat * sat; // насыщенные пиксели весят больше: тон кадра, а не серая дымка
          r += px[i] * k; g += px[i + 1] * k; b += px[i + 2] * k; w += k;
        }
        r /= w * 255; g /= w * 255; b /= w * 255;
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
        let h = 0;
        if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h = Math.round(((h * 60) + 360) % 360);
        const s = Math.round(Math.min(55, Math.max(36, (d / (1 - Math.abs(mx + mn - 1) || 1)) * 100)));
        band.style.setProperty('--tone-d', `hsl(${h} ${s}% 24%)`);
        band.style.setProperty('--tone-n', `hsl(${h} ${Math.round(s * 0.8)}% 22%)`);
      }).catch(() => {});
    }
    const main = document.querySelector('.gal-main');
    const catHref = `index.html${CAT[m.c] ? `?cat=${CAT[m.c]}` : ''}#catalog`;
    document.querySelectorAll('[data-f="cat"], [data-f-cat-link]').forEach((el) => (el.href = catHref));
    document.title = `${m.t} — gtavimods`;
    const sim = document.querySelector('[data-similar]');
    if (sim) {
      const keys = Object.keys(MODS).filter((k) => k !== slug);
      const same = keys.filter((k) => MODS[k].c === m.c);
      sim.innerHTML = same.concat(keys.filter((k) => MODS[k].c !== m.c)).slice(0, 5).map(card).join('');
    }
    let swapN = 0;
    document.querySelectorAll('.thumbs button').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('.thumbs button').forEach((x) => x.removeAttribute('aria-current'));
      b.setAttribute('aria-current', 'true');
      const next = b.querySelector('img').src;
      if (next === main.src) return;
      const n = ++swapN;
      const pre = new Image();
      pre.src = next;
      (pre.decode ? pre.decode() : Promise.resolve()).catch(() => {}).then(() => {
        if (n !== swapN) return;
        main.parentElement.querySelectorAll('.gal-ghost').forEach((g) => g.remove());
        const ghost = main.cloneNode();
        ghost.className = 'gal-main gal-ghost';
        ghost.alt = '';
        Object.assign(ghost.style, { top: main.offsetTop + 'px', left: main.offsetLeft + 'px', width: main.offsetWidth + 'px', height: main.offsetHeight + 'px' });
        main.after(ghost);
        main.src = next;
        ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, easing: 'ease', fill: 'forwards' })
          .finished.then(() => ghost.remove(), () => {});
      });
    }));
  }

  /* ---------- до / после ---------- */
  document.querySelectorAll('.ba-box').forEach((box) => {
    const r = box.querySelector('.ba-range');
    let cur = Number(r.value), raf = 0, last = 0;
    const paint = () => {
      box.style.setProperty('--pos', cur + '%');
      box.style.setProperty('--px', (box.clientWidth * cur) / 100 + 'px');
    };
    const tick = (t) => {
      const target = Number(r.value);
      const dt = last ? Math.min(t - last, 64) : 16;
      last = t;
      cur += (target - cur) * (1 - Math.exp(-dt / 70));
      if (Math.abs(target - cur) < 0.05) { cur = target; raf = 0; last = 0; paint(); return; }
      paint();
      raf = requestAnimationFrame(tick);
    };
    r.addEventListener('input', () => {
      if (reduce.matches) { cur = Number(r.value); paint(); return; }
      if (!raf) raf = requestAnimationFrame(tick);
    });
    if ('ResizeObserver' in window) new ResizeObserver(paint).observe(box);
    box.classList.add('mv');
    paint();
  });

  /* ---------- первый экран: ждём шрифт и кадр, потом заголовок, строка и кадр встают одним движением (CSS, html.go).
     Вернулись переходом — vt.js уже снял .wait, вступления нет. Остальные кадры вкладок декодируются заранее,
     чтобы первая смена кадра не ждала распаковки ---------- */
  // Каталог не встаёт раньше первого экрана: наблюдение за карточками включается, когда .wait снят
  // (вступлением, страховкой из <head> или возвратом переходом). Первый ряд идёт следом за кадром (+160 мс).
  let rvBase = 0, startRv;
  const rvGate = new Promise((r) => { startRv = r; });
  if (root.classList.contains('wait')) {
    const mo = new MutationObserver(() => {
      if (root.classList.contains('wait')) return;
      mo.disconnect();
      if (root.classList.contains('go')) { rvBase = 160; setTimeout(() => { rvBase = 0; }, 600); }
      startRv();
    });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  } else startRv();
  const warm = () => document.querySelectorAll('.ha-frame img:not(.is-on)').forEach((i) => i.decode && i.decode().catch(() => {}));
  if (page === 'index' && root.classList.contains('wait')) {
    const imgs = [...document.querySelectorAll('.ha-frame img.is-on')].filter((i) => getComputedStyle(i).display !== 'none');
    const ready = Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      ...imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve())),
    ]);
    const go = () => { if (!root.classList.contains('wait')) return; root.classList.remove('wait'); root.classList.add('go'); };
    Promise.race([ready, new Promise((r) => setTimeout(r, 1200))]).then(() => { requestAnimationFrame(go); setTimeout(warm, 1600); });
  } else { root.classList.remove('wait'); if (page === 'index') setTimeout(warm, 300); }

  /* ---------- каталог: карточки встают, как только край попал в экран ---------- */
  const STEP = [0, 50, 90, 120, 140];
  document.querySelectorAll('.card-pic').forEach(settle);
  if ('IntersectionObserver' in window && page === 'index') {
    document.querySelectorAll('.catalog .card, .cats').forEach((c) => c.setAttribute('data-rv', ''));
    const io = new IntersectionObserver((entries) => {
      const rows = new Map();
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        const key = Math.round(el.getBoundingClientRect().top);
        if (!rows.has(key)) rows.set(key, []);
        rows.get(key).push(el);
      });
      [...rows.keys()].sort((a, b) => a - b).forEach((k, ri) => {
        rows.get(k).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).forEach((el, i) => {
          el.style.setProperty('--d', (reduce.matches ? 0 : rvBase + ri * 70 + (STEP[i] ?? 140)) + 'ms');
          el.classList.add('in');
        });
      });
    }, { rootMargin: '0px 0px 15% 0px', threshold: 0 });
    root.classList.add('mo');
    rvGate.then(() => document.querySelectorAll('[data-rv]').forEach((el) => io.observe(el)));
  }

  /* ---------- сетка при смене категории или сортировки ---------- */
  const grid = document.querySelector('.catalog .grid');
  let swapT = 0;
  window.gtaGridSwap = function (update) {
    if (!grid) { if (update) update(); return; }
    if (reduce.matches) { if (update) update(); grid.animate([{ opacity: 0.4 }, { opacity: 1 }], 200); return; }
    clearTimeout(swapT);
    grid.classList.add('swap');
    swapT = setTimeout(() => {
      if (update) update();
      const cards = [...grid.querySelectorAll('.card')];
      grid.classList.remove('swap');
      const vh = innerHeight;
      const rows = [];
      cards.forEach((c) => {
        const r = c.getBoundingClientRect();
        if (r.top > vh || r.bottom < 0) return;
        let row = rows.find((x) => Math.abs(x.top - r.top) < 4);
        if (!row) rows.push((row = { top: r.top, els: [] }));
        row.els.push(c);
      });
      rows.forEach((row, ri) => row.els.forEach((c, i) => c.animate(
        [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
        { duration: 480, delay: ri * 60 + (STEP[i] ?? 140) / 2, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' })));
    }, 160);
  };
  /* ---------- лайк (макет): числа лайков пока нет, кнопка только отмечает ---------- */
  document.querySelectorAll('.btn-like').forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') === 'true';
    b.setAttribute('aria-pressed', String(!on));
    const n = b.querySelector('[data-f="likes"]');
    const v = parseInt(n.textContent.replace(/\D/g, ''), 10);
    if (!Number.isNaN(v)) n.textContent = fmt(v + (on ? -1 : 1));
  }));

  /* ---------- подвал: правила лесенкой, кадр из фона темы, буквы gtavimods волной (CSS, раздел 4 «движение»).
     Один раз: элемент отписывается после входа. Без IO или при reduced-motion data-fm не ставится и ничего не прячется.
     Сцена стартует, когда в экран попало само слово (иначе на ПК буквы выезжают ниже края), и ждёт декодирования
     неба и города своей темы не дольше 500 мс, чтобы не проявлялся пустой фон и картинка не выскакивала посреди входа. ---------- */
  const foot = document.querySelector('.foot');
  if (foot && 'IntersectionObserver' in window && !reduce.matches) {
    const stage = foot.querySelector('.foot-stage');
    const word = foot.querySelector('.foot-word');
    const rules = [...foot.querySelectorAll('.rules li')];
    foot.setAttribute('data-fm', '');
    const RSTEP = [0, 80, 140];
    const playStage = () => {
      // оба слоя своей темы (небо и город): ждём, чтобы город не проявился раньше неба
      const imgs = [...foot.querySelectorAll('.foot-scene img, .foot-cut img')].filter((i) => getComputedStyle(i).display !== 'none');
      imgs.forEach((i) => { i.loading = 'eager'; });
      const ready = Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : null)));
      Promise.race([ready, new Promise((r) => setTimeout(r, 500))]).then(() => requestAnimationFrame(() => stage.classList.add('in')));
    };
    const fio = new IntersectionObserver((entries) => {
      const batch = [];
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        fio.unobserve(e.target);
        if (e.target === word) playStage(); else batch.push(e.target);
      });
      // прыжок вниз (End, якорь): правила выше вошедшего уже за верхним краем и сами не пересекутся — открываем их тоже
      const last = Math.max(-1, ...batch.map((li) => rules.indexOf(li)));
      rules.slice(0, last).forEach((li) => { if (!li.classList.contains('in') && !batch.includes(li)) { fio.unobserve(li); batch.push(li); } });
      batch.sort((a, b) => rules.indexOf(a) - rules.indexOf(b)).forEach((li, i) => {
        li.style.setProperty('--d', (RSTEP[i] ?? 140) + 'ms');
        li.classList.add('in');
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.3 });
    rules.forEach((li) => fio.observe(li));
    if (stage && word) fio.observe(word);
  }

  /* главная кнопка подвала тянется к курсору: до 6 px по горизонтали и 4 px по вертикали, только мышь/тачпад */
  const go = foot && foot.querySelector('.foot-go');
  if (go && matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce.matches) {
    let raf = 0, px = 0, py = 0, tx = 0, ty = 0;
    const pull = () => {
      raf = 0;
      const r = go.getBoundingClientRect();
      // центр без текущего сдвига, иначе кнопка «убегает» от собственного смещения
      const cx = r.left - tx + r.width / 2, cy = r.top - ty + r.height / 2;
      const dx = Math.max(-1, Math.min(1, (px - cx) / (r.width / 2)));
      const dy = Math.max(-1, Math.min(1, (py - cy) / (r.height / 2)));
      tx = dx * 6; ty = dy * 4;
      go.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
    };
    go.addEventListener('pointerenter', () => go.classList.add('pull'));
    go.addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(pull); });
    go.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf); raf = 0; tx = 0; ty = 0;
      go.classList.remove('pull');
      go.style.translate = '';
    });
  }
})();
