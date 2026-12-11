// gtavimods v4 — окна и формы: поиск по модам (кнопка «Поиск» в шапке, клавиши / и Ctrl+K),
// жалоба на мод (ссылки с data-complaint и адрес #complaint), форма заявки на submit.html и статус заявки на submission.html.
// Грузится после theme.js (берёт оттуда gtaMatch, gtaShort). Данные — mods.js.
//
// Отправка. На сайте формы шлют JSON на POST /api/submissions и POST /api/complaints (поля — как в src/app/api/*/route.ts).
// В макете сервера нет: LIVE = false, ответ сервера изображается (пауза и выдуманный токен), в консоль ничего не уходит.
(function () {
  const MODS = window.MODS || {};
  const LIVE = false;
  const ICO = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const short = window.gtaShort || ((m) => m.t.split(':')[0]);
  const root = document.documentElement;
  const page = document.body.dataset.page;

  function thumb(m) {
    const p = window.modPic(m);
    return p ? `<img class="card-pic${m.fit ? ' fit' : ''}" src="${p}" alt="" width="1280" height="720" loading="lazy" decoding="async">`
      : `<span class="card-pic card-blank ld" aria-hidden="true"><span>${esc(short(m))}</span></span>`;
  }

  // окно: <dialog> поверх страницы. Клик по затемнению закрывает, страница под окном не прокручивается
  function makeDialog(cls, label, html) {
    const d = document.createElement('dialog');
    d.className = `dlg ${cls}`;
    d.setAttribute('aria-label', label);
    d.setAttribute('data-lenis-prevent', '');
    d.innerHTML = html;
    document.body.append(d);
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => root.classList.remove('dlg-open'));
    d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => d.close()));
    return d;
  }
  const open = (d) => { if (d.open) return; root.classList.add('dlg-open'); d.showModal(); };

  /* ---------- отправка ---------- */
  function send(url, data) {
    if (LIVE) {
      return fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
        .then((r) => r.json().then((j) => ({ status: r.status, ...j })));
    }
    const token = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('');
    return new Promise((r) => setTimeout(() => r(url.includes('submissions')
      ? { status: 201, ok: true, token, statusUrl: `/ru/submission/${token}` }
      : { status: 201, ok: true, id: token.slice(0, 12) }), 600));
  }

  /* ---------- проверка полей: те же правила, что на сервере (src/lib/moderation.ts) ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const TG_RE = /^@[A-Za-z0-9_]{4,32}$/;
  const isUrl = (v) => { try { const u = new URL(v); return /^https?:$/.test(u.protocol) && v.length <= 500; } catch (e) { return false; } };
  const values = (form) => Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]));
  function showErrors(form, errs) {
    form.querySelectorAll('.fld').forEach((f) => {
      const k = f.dataset.f, msg = errs[k] || '';
      const e = f.querySelector('.err');
      if (e) e.textContent = msg;
      f.toggleAttribute('data-err', !!msg);
      f.querySelectorAll('input, select, textarea').forEach((c) => { if (msg) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid'); });
    });
    const keys = Object.keys(errs);
    const sum = form.querySelector('.f-sum');
    if (sum) {
      sum.hidden = !keys.length;
      const n = keys.length;
      sum.innerHTML = n ? `<b>${n === 1 ? 'Одно поле' : `${n} ${n < 5 ? 'поля' : 'полей'}`} ${n === 1 ? 'заполнено' : 'заполнены'} не так.</b> Исправьте отмеченное красным и отправьте ещё раз.` : '';
    }
    const first = keys.map((k) => form.querySelector(`.fld[data-f="${k}"]`)).find(Boolean);
    if (first) {
      const c = first.querySelector('input:not([type=hidden]), select, textarea');
      first.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (c) setTimeout(() => c.focus({ preventScroll: true }), 300);
    }
  }
  // поле исправили — ошибка у него гаснет сразу, остальные ждут следующей отправки
  function liveClear(form) {
    form.addEventListener('input', (e) => {
      const f = e.target.closest('.fld');
      if (!f || !f.hasAttribute('data-err')) return;
      f.removeAttribute('data-err');
      const er = f.querySelector('.err'); if (er) er.textContent = '';
      f.querySelectorAll('[aria-invalid]').forEach((c) => c.removeAttribute('aria-invalid'));
    });
  }

  /* =========================== поиск =========================== */
  const findBtns = document.querySelectorAll('.find-btn');
  let sx = null, sxQ, sxList, sxCap, items = [], act = -1;
  function buildSearch() {
    sx = makeDialog('dlg-find', 'Поиск модов', `
      <form class="sx-field" role="search">
        <label class="sr" for="sx-q">Поиск модов</label>
        ${ICO('search')}
        <input id="sx-q" type="search" placeholder="Название мода, автор или категория" autocomplete="off" spellcheck="false"
          role="combobox" aria-expanded="true" aria-controls="sx-ul" aria-autocomplete="list">
        <button class="sx-esc" type="button" data-close aria-label="Закрыть поиск"><span class="k">Esc</span><span class="m">Закрыть</span></button>
      </form>
      <div class="sx-list"><p class="sx-cap" id="sx-cap"></p><ul id="sx-ul" role="listbox" aria-labelledby="sx-cap"></ul></div>
      <p class="sx-keys" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd>выбрать</span><span><kbd>Enter</kbd>открыть</span><span><kbd>Esc</kbd>закрыть</span></p>`);
    sxQ = sx.querySelector('#sx-q'); sxList = sx.querySelector('#sx-ul'); sxCap = sx.querySelector('#sx-cap');
    sx.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); go(); });
    sxQ.addEventListener('input', render);
    sxQ.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        setAct((act + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length);
      } else if (e.key === 'Enter') { e.preventDefault(); go(); }
    });
    sxList.addEventListener('click', (e) => { const o = e.target.closest('[role=option]'); if (o) location.href = o.dataset.href; });
    sxList.addEventListener('pointermove', (e) => { const o = e.target.closest('[role=option]'); if (o) setAct(items.indexOf(o), true); });
  }
  function setAct(i, quiet) {
    act = i;
    items.forEach((o, j) => o.setAttribute('aria-selected', String(j === i)));
    if (items[i]) { sxQ.setAttribute('aria-activedescendant', items[i].id); if (!quiet) items[i].scrollIntoView({ block: 'nearest' }); }
    else sxQ.removeAttribute('aria-activedescendant');
  }
  function go() {
    const o = items[act];
    if (o) location.href = o.dataset.href;
    else if (sxQ.value.trim()) location.href = `index.html?q=${encodeURIComponent(sxQ.value.trim())}#catalog`;
  }
  // совпадение в названии подчёркивается розовым
  function hl(t, q) {
    const w = q.trim().split(/\s+/)[0];
    if (!w) return esc(t);
    const i = t.toLowerCase().replace(/ё/g, 'е').indexOf(w.toLowerCase().replace(/ё/g, 'е'));
    return i < 0 ? esc(t) : `${esc(t.slice(0, i))}<mark>${esc(t.slice(i, i + w.length))}</mark>${esc(t.slice(i + w.length))}`;
  }
  function render() {
    const q = sxQ.value.trim();
    const all = Object.keys(MODS);
    const at = (k) => (MODS[k].src && MODS[k].src.at) || '';
    const stars = (k) => (MODS[k].src && MODS[k].src.stars) || 0;
    let keys;
    if (!q) {
      keys = all.sort((a, b) => at(b).localeCompare(at(a)) || stars(b) - stars(a)).slice(0, 5);
      sxCap.textContent = 'Новые релизы';
    } else {
      const lq = q.toLowerCase().replace(/ё/g, 'е');
      keys = all.filter((k) => window.gtaMatch(MODS[k], k, q))
        .sort((a, b) => (MODS[b].t.toLowerCase().startsWith(lq) - MODS[a].t.toLowerCase().startsWith(lq)) || stars(b) - stars(a));
      const n = keys.length;
      sxCap.textContent = n ? `Нашли ${n} ${n % 10 === 1 && n % 100 !== 11 ? 'мод' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'мода' : 'модов'}` : '';
    }
    const MAX = 6;
    let html = keys.slice(0, MAX).map((k, i) => {
      const m = MODS[k];
      return `<li class="sx-opt" role="option" id="sx-o${i}" aria-selected="false" data-href="mod.html?m=${k}">${thumb(m)}<span><b>${hl(m.t, q)}</b><small>${esc(m.c)}, ${esc(m.a)}</small></span></li>`;
    }).join('');
    if (q && keys.length > MAX) html += `<li class="sx-all" role="option" id="sx-oall" aria-selected="false" data-href="index.html?q=${encodeURIComponent(q)}#catalog">Все ${keys.length} в&nbsp;каталоге</li>`;
    sxList.innerHTML = html;
    sxList.hidden = !keys.length;
    let none = sx.querySelector('.sx-none');
    if (q && !keys.length) {
      if (!none) { none = document.createElement('div'); none.className = 'sx-none'; sxList.after(none); }
      none.innerHTML = `<p>Ничего не нашли по&nbsp;запросу «${esc(q)}»</p><p>Проверьте написание или поищите по&nbsp;автору. Нужного мода нет? <a href="submit.html">Предложите его</a>, проверим и&nbsp;добавим.</p>`;
      sxCap.hidden = true;
    } else { if (none) none.remove(); sxCap.hidden = false; }
    items = [...sxList.querySelectorAll('[role=option]')];
    setAct(q && items.length ? 0 : -1);
  }
  function openSearch(q) {
    if (!sx) buildSearch();
    sxQ.value = q || '';
    render();
    open(sx);
    sxQ.focus();
  }
  window.gtaSearch = openSearch;
  findBtns.forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openSearch(); }));
  document.addEventListener('keydown', (e) => {
    const typing = e.target.closest && e.target.closest('input, textarea, select, [contenteditable]');
    if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      if (document.querySelector('dialog[open]')) return;
      e.preventDefault(); openSearch();
    }
  });

  /* =========================== жалоба =========================== */
  const TYPES = [
    ['COPYRIGHT', 'Нарушены права автора (DMCA)', 'Мод выложен без разрешения или это чужая работа'],
    ['VIRUS', 'Вирус или подозрительный файл', 'Антивирус ругается или файл ведёт себя странно'],
    ['NOT_WORKING', 'Не работает', 'Не ставится, вылетает, не та версия игры'],
    ['OTHER', 'Другое', 'Неверное описание, битая ссылка, что-то ещё'],
  ];
  const NW = [['crash', 'Игра вылетает'], ['install', 'Не ставится'], ['version', 'Не та версия игры'], ['broken', 'Битый архив или файл'], ['other', 'Другое']];
  let cd = null;
  const fld = (name, label, control, o = {}) => `<div class="fld" data-f="${name}"${o.hidden ? ' hidden' : ''}>${label ? `<label for="c-${name}">${label}${o.opt ? ' <span class="opt">по&nbsp;желанию</span>' : ''}</label>` : ''}${control}${o.hint ? `<p class="hint" id="h-${name}">${o.hint}</p>` : ''}<p class="err" id="e-${name}"></p></div>`;
  function modOptions() {
    return Object.keys(MODS).sort((a, b) => MODS[a].t.localeCompare(MODS[b].t, 'ru')).map((k) => `<option value="${k}">${esc(MODS[k].t)}</option>`).join('');
  }
  function buildComplaint() {
    cd = makeDialog('dlg-cmp', 'Пожаловаться на мод', `
      <div class="dlg-head"><h2 id="cmp-h" tabindex="-1">Пожаловаться на&nbsp;мод</h2><button class="dlg-x" type="button" data-close aria-label="Закрыть">${ICO('x')}</button></div>
      <form class="dlg-body" novalidate>
        <p>Разбираем каждую жалобу за&nbsp;48&nbsp;часов. Итог напишем на&nbsp;ваш контакт.</p>
        <div class="fld" data-f="modUrl">
          <span class="lbl" id="l-mod">Мод</span>
          <div class="mod-pick" hidden></div>
          <div class="mod-choose">
            <select class="inp" id="c-mod" name="mod" aria-labelledby="l-mod"><option value="">Выберите мод из каталога</option>${modOptions()}</select>
            <input class="inp" id="c-modUrl" name="modUrl" type="url" inputmode="url" placeholder="или ссылка на страницу мода" aria-label="Ссылка на страницу мода">
          </div>
          <p class="err" id="e-modUrl"></p>
        </div>
        <div class="fld" data-f="type">
          <fieldset class="choice"><legend>Что случилось</legend>
          ${TYPES.map(([v, t, s]) => `<label class="opt-row"><input type="radio" name="type" value="${v}"><span><b>${t}</b><small>${s}</small></span></label>`).join('')}
          </fieldset><p class="err" id="e-type"></p>
        </div>
        ${fld('notWorkingReason', 'Что именно не работает', `<select class="inp" id="c-notWorkingReason" name="notWorkingReason"><option value="">Выберите</option>${NW.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`, { hidden: true })}
        ${fld('rightsProof', 'Чем подтверждаете права', `<textarea class="inp" id="c-rightsProof" name="rightsProof" rows="3" placeholder="Ссылка на оригинал, ваш профиль автора, дата публикации" aria-describedby="h-rightsProof"></textarea>`, { hidden: true, hint: 'Что ещё приложить, описано на&nbsp;странице <a href="dmca.html">DMCA</a>' })}
        ${fld('reason', 'Опишите, в чём дело', `<textarea class="inp" id="c-reason" name="reason" rows="4" placeholder="Например: файл из релиза удаляет сохранения" aria-describedby="h-reason"></textarea>`, { hint: 'Не короче 10 символов' })}
        ${fld('complainantName', 'Как к вам обращаться', `<input class="inp" id="c-complainantName" name="complainantName" autocomplete="nickname">`)}
        ${fld('contact', 'Контакт для ответа', `<input class="inp" id="c-contact" name="contact" placeholder="@ник в Telegram, почта или ссылка на профиль" autocomplete="email" aria-describedby="h-contact">`, { hint: 'Сюда напишем, чем закончилась проверка' })}
        <div class="hp" aria-hidden="true"><label>Сайт <input name="website" tabindex="-1" autocomplete="off"></label></div>
        <div class="dlg-act"><button class="pill" type="submit">Отправить жалобу</button><button class="btn-line" type="button" data-close>Отмена</button></div>
      </form>`);
    const form = cd.querySelector('form');
    liveClear(form);
    form.addEventListener('change', (e) => {
      if (e.target.name === 'type') {
        const v = e.target.value;
        form.querySelector('[data-f=notWorkingReason]').hidden = v !== 'NOT_WORKING';
        form.querySelector('[data-f=rightsProof]').hidden = v !== 'COPYRIGHT';
      }
      if (e.target.name === 'mod' && e.target.value) form.querySelector('#c-modUrl').value = '';
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = values(form), errs = {};
      if (!v.mod && !v.modUrl) errs.modUrl = 'Выберите мод из списка или вставьте ссылку на его страницу';
      else if (v.modUrl && !isUrl(v.modUrl)) errs.modUrl = 'Ссылка на мод: нужна ссылка вида https://…';
      if (!v.type) errs.type = 'Выберите, что случилось';
      if (v.type === 'NOT_WORKING' && !v.notWorkingReason) errs.notWorkingReason = 'Выберите, что именно не работает';
      if (v.type === 'COPYRIGHT' && (v.rightsProof || '').length < 10) errs.rightsProof = 'Приложите подтверждение прав: ссылку на оригинал или профиль автора';
      if ((v.reason || '').length < 10) errs.reason = 'Опишите подробнее: не короче 10 символов';
      if (!v.complainantName) errs.complainantName = 'Напишите имя или ник';
      if (!v.contact) errs.contact = 'Укажите контакт: Telegram (@ник) или почту';
      else if (!(EMAIL_RE.test(v.contact) || TG_RE.test(v.contact) || isUrl(v.contact))) errs.contact = 'Контакт: Telegram (@ник), почта или ссылка на профиль';
      showErrors(form, errs);
      if (Object.keys(errs).length) return;
      const btn = form.querySelector('[type=submit]');
      btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Отправляем…';
      send('/api/complaints', v).then((r) => {
        if (!r.ok) { btn.removeAttribute('aria-busy'); btn.textContent = 'Отправить жалобу'; showErrors(form, r.errors || { reason: r.error || 'Не получилось отправить. Попробуйте ещё раз' }); return; }
        const strong = v.type === 'COPYRIGHT' || v.type === 'VIRUS';
        form.outerHTML = `<div class="dlg-done" role="status">
          <h2>Разберём за&nbsp;48&nbsp;часов</h2>
          <p>Жалоба принята. Итог напишем на&nbsp;${esc(v.contact)}.${strong ? ' Если жалоба подтвердится, мод скроем, а&nbsp;файл добавим в&nbsp;чёрный список, чтобы его нельзя было выложить снова.' : ''}</p>
          <button class="pill" type="button" data-close>Закрыть</button></div>`;
        cd.querySelector('.dlg-head h2').textContent = 'Жалоба отправлена';
        cd.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => cd.close()));
        cd.querySelector('.dlg-done .pill').focus();
      });
    });
  }
  function pickMod(slug) {
    const form = cd.querySelector('form');
    const box = form.querySelector('.mod-pick'), choose = form.querySelector('.mod-choose');
    const sel = form.querySelector('#c-mod');
    if (slug && MODS[slug]) {
      const m = MODS[slug];
      sel.value = slug;
      box.innerHTML = `${thumb(m)}<span><b>${esc(m.t)}</b><small>${esc(m.c)}, ${esc(m.a)}</small></span><button type="button">Другой мод</button>`;
      box.hidden = false; choose.hidden = true;
      box.querySelector('button').addEventListener('click', () => { box.hidden = true; choose.hidden = false; sel.value = ''; sel.focus(); });
    } else { box.hidden = true; choose.hidden = false; sel.value = ''; }
  }
  function openComplaint(slug, type) {
    if (!cd || !cd.querySelector('form')) { if (cd) cd.remove(); buildComplaint(); }
    pickMod(slug);
    if (type) { const r = cd.querySelector(`input[name=type][value=${type}]`); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } }
    open(cd);
    // фокус на заголовок окна: Tab ведёт к первому полю, рамка фокуса не загорается на варианте сама
    cd.querySelector('#cmp-h').focus();
  }
  window.gtaComplaint = openComplaint;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-complaint]');
    if (!a) return;
    e.preventDefault();
    openComplaint(a.dataset.complaint, a.dataset.type);
  });
  if (location.hash === '#complaint') setTimeout(() => openComplaint(new URLSearchParams(location.search).get('m') || '', ''), 200);

  /* =========================== заявка: submit.html =========================== */
  const sub = document.getElementById('sub-form');
  if (sub) {
    liveClear(sub);
    const qs = new URLSearchParams(location.search);
    // «Вы автор? Заберите мод» со страницы мода: ссылка, название и автор уже заполнены
    const claim = qs.get('claim');
    if (claim && MODS[claim]) {
      const m = MODS[claim], s = m.src || {};
      sub.fileUrl.value = s.repo ? `https://github.com/${s.repo}` : '';
      sub.modTitle.value = short(m);
      sub.authorName.value = m.a || '';
      sub.querySelector('input[name=rights][value=author]').checked = true;
      const lede = document.querySelector('.soon-sub');
      if (lede) lede.innerHTML = `Вы автор ${esc(short(m))}? Отправьте заявку, и&nbsp;мы привяжем мод к&nbsp;вам: ссылка и&nbsp;название уже заполнены.`;
    }
    const consentBox = sub.querySelector('[data-f=consent]');
    const syncRights = () => { consentBox.hidden = (sub.querySelector('input[name=rights]:checked') || {}).value !== 'allowed'; };
    sub.addEventListener('change', (e) => {
      if (e.target.name === 'rights') syncRights();
      if (e.target.type === 'file') { const n = sub.querySelector('.file-name'); n.textContent = e.target.files[0] ? e.target.files[0].name : 'Файл не выбран'; }
    });
    syncRights();
    sub.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = values(sub), errs = {};
      if (!v.fileUrl) errs.fileUrl = 'Вставьте ссылку на мод: релиз на GitHub, страницу на Fluxer или сайт автора';
      else if (!isUrl(v.fileUrl)) errs.fileUrl = 'Нужна ссылка вида https://…';
      if ((v.modTitle || '').length < 2) errs.modTitle = 'Напишите название мода';
      if (!v.authorName) errs.authorName = 'Напишите автора или его ник';
      if (!v.rights) errs.rights = 'Выберите: вы автор или автор разрешил';
      if (v.rights === 'allowed' && !v.consentUrl && !(v.consentShot && v.consentShot.size)) errs.consent = 'Покажите, где автор разрешил: ссылка или скрин';
      if (v.contact && v.contact.length < 3) errs.contact = 'Ник в Telegram или Discord, или почта';
      if (!v.agree) errs.agree = 'Без согласия с правилами заявку не примем';
      showErrors(sub, errs);
      if (Object.keys(errs).length) return;
      // на сервер: поля route.ts; категория, раннер и согласие автора уходят строками в описание, пока у заявки нет своих полей
      const extra = [
        v.category && `Категория: ${v.category}`,
        v.runsOn && `Работает на: ${v.runsOn}`,
        v.rights === 'author' ? 'Права: я автор' : `Права: автор разрешил${v.consentUrl ? `, ${v.consentUrl}` : ''}${v.consentShot && v.consentShot.size ? ', скрин приложен' : ''}`,
      ].filter(Boolean).join('\n');
      const data = { fileUrl: v.fileUrl, modTitle: v.modTitle, authorName: v.authorName, contact: v.contact || '', description: [v.description, extra].filter(Boolean).join('\n\n'),
        rightsConfirmed: true, website: v.website || '', lang: 'ru' };
      const btn = sub.querySelector('[type=submit]');
      btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Отправляем…';
      send('/api/submissions', data).then((r) => {
        btn.removeAttribute('aria-busy'); btn.textContent = 'Отправить заявку';
        if (!r.ok) { showErrors(sub, r.errors || { fileUrl: r.error || 'Не получилось отправить. Попробуйте ещё раз' }); return; }
        try { sessionStorage.setItem('sub-title', v.modTitle); } catch (err) {}
        const link = `submission.html?t=${r.token}&s=NEW`;
        const shown = `gtavimods.org${r.statusUrl}`;
        const sec = document.querySelector('.sub');
        sec.innerHTML = `
          <h1 class="soon-h" id="sub-h" tabindex="-1">Заявка принята</h1>
          <p class="soon-sub">Сохраните ссылку: по&nbsp;ней видно, что с&nbsp;заявкой, и&nbsp;что поправить, если попросим.${v.contact ? ` Ответ продублируем на&nbsp;${esc(v.contact)}.` : ''}</p>
          <dl class="done-link"><dt>Статус заявки</dt><dd><a href="${link}">${esc(shown)}</a></dd><button class="btn-line copy" type="button">Скопировать</button></dl>
          <div class="next">
            <div><h2>Что дальше</h2><p>Проверим ссылку, описание и&nbsp;права. Файл релиза скачаем и&nbsp;прогоним через антивирус. Статус меняется на&nbsp;странице заявки.</p><a class="pill" href="${link}">Открыть статус заявки</a></div>
            <div><h2>Ещё один мод</h2><p>Каждый мод отдельной заявкой: так быстрее проверить.</p><a class="btn-line" href="submit.html">Предложить ещё мод</a></div>
          </div>`;
        const cp = sec.querySelector('.copy');
        cp.addEventListener('click', () => {
          (navigator.clipboard ? navigator.clipboard.writeText(`https://${shown}`) : Promise.reject()).then(() => { cp.textContent = 'Скопировано'; }, () => { cp.textContent = 'Выделите ссылку'; });
        });
        scrollTo({ top: 0 });
        sec.querySelector('#sub-h').focus({ preventScroll: true });
      });
    });
  }

  /* =========================== статус заявки: submission.html =========================== */
  const st = document.querySelector('[data-sub-status]');
  if (st) {
    const qs = new URLSearchParams(location.search);
    const S = {
      NEW: ['Заявка получена', 'Мы ещё не открывали её. Статус меняется на этой странице, сохраните ссылку.', 'получена'],
      IN_REVIEW: ['Заявка на проверке', 'Смотрим файл, скриншоты и описание.', 'на проверке'],
      CHANGES_REQUIRED: ['Нужны правки', 'Без этих правок мод опубликовать не можем.', 'нужны правки'],
      APPROVED: ['Заявка одобрена', 'Готовим страницу мода. Ссылка появится здесь.', 'одобрена'],
      REJECTED: ['Заявка отклонена', 'Мод не будет опубликован.', 'отклонена'],
    };
    const s = S[qs.get('s')] ? qs.get('s') : 'CHANGES_REQUIRED';
    let title = 'LARP Launcher';
    try { title = sessionStorage.getItem('sub-title') || title; } catch (e) {}
    const day = new Date().toLocaleDateString('ru-RU');
    st.querySelector('#sub-h').textContent = S[s][0];
    st.querySelector('.soon-sub').textContent = S[s][1];
    const dl = st.querySelector('.status');
    dl.dataset.s = s;
    dl.querySelector('[data-v=mod]').textContent = title;
    dl.querySelector('[data-v=status]').textContent = S[s][2];
    dl.querySelectorAll('[data-v=day]').forEach((d) => { d.textContent = day; });
    st.querySelectorAll('[data-when]').forEach((b) => { b.hidden = !b.dataset.when.split(' ').includes(s); });
    document.title = `${S[s][0]} — gtavimods`;
  }
})();
