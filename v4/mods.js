// Данные модов (макет). Грузится в <head>, чтобы кадр страницы мода стоял уже в первом кадре перелёта.
window.MODS = {
  'leonida-clear-air': { t: 'Leonida Clear Air', c: 'Графика и ReShade', img: 'city-day', night: 'boat-squalo', size: '48 МБ', a: 'kostya_vc', v: '1.4', d: 12480, l: 1204, ba: true },
  'rideout-kit': { t: 'Rideout Kit: подвеска и диски для лоурайдеров', c: 'Транспорт', img: 'tuning-rideout', size: '96 МБ', a: 'lowlowla', v: '1.5', d: 7019, l: 845 , w: 'Добавляет в тюнинг-салон низкую подвеску и хромированные диски для лоурайдеров. Высоту кузова можно менять прямо в гараже.' },
  'cheetah-classic': { t: 'Cheetah Classic: заводские диски и бамперы', c: 'Транспорт', img: 'car-cheetah', size: '112 МБ', a: 'deltamods', v: '2.0', d: 8312, l: 906 , w: 'Возвращает Cheetah заводские диски и бамперы вместо спортивного обвеса. Остальной тюнинг машины работает как раньше.' },
  'disco-looks': { t: 'Диско-образы: 18 костюмов для Люсии и Джейсона', c: 'Персонажи и одежда', img: 'outfit-looks', size: '220 МБ', a: 'miamiknit', v: '1.1', d: 6120, l: 877 , w: 'Добавляет в магазины одежды 18 костюмов в стиле диско для Люсии и Джейсона. Вещи сочетаются с одеждой из игры.' },
  'grassrivers-fog': { t: 'Грассриверс без тумана до горизонта', c: 'Графика и ReShade', img: 'swamp', size: '6 МБ', a: 'swampfox', v: '1.1', d: 5207, l: 488, ba: true , w: 'Убирает густой туман над болотами Грассриверс: дальний берег и деревья видно до горизонта.' },
  'revolver-pack': { t: 'Revolver Pack: 6 моделей с новыми звуками', c: 'Оружие', img: 'weapon-revolvers', size: '210 МБ', a: 'iron_lu', v: '1.3', d: 6941, l: 702 , w: 'Заменяет модели шести револьверов и добавляет каждому свой звук выстрела и перезарядки.' },
  'vc-86-wardrobe': { t: 'Гардероб Vice City 86: 40 вещей в магазины', c: 'Персонажи и одежда', img: 'outfit-vcstyle', size: '340 МБ', a: 'miamiknit', v: '0.9', d: 4388, l: 651 , w: 'Добавляет в магазины Вайс-Сити 40 вещей в духе 1986 года: пиджаки, рубашки, кроссовки и очки.' },
  'ganado-clean': { t: 'Ganado без ржавчины и вмятин', c: 'Транспорт', img: 'car-ganado', size: '64 МБ', a: 'deltamods', v: '1.0', d: 3120, l: 297 , w: 'Убирает ржавчину и вмятины с Ganado: машина выглядит как новая из салона.' },
  'neon-signs': { t: 'Вывески клубов ярче ночью, без пересвета', c: 'Графика и ReShade', img: 'car-fang', size: '12 МБ', a: 'swampfox', v: '1.2', d: 2876, l: 341, ba: true , w: 'Делает неоновые вывески клубов ярче ночью, но не засвечивает кадр вокруг них.' },
  'busy-streets': { t: 'Больше прохожих на пляже и в центре', c: 'Скрипты и геймплей', img: 'keys-2', size: '2 МБ', a: 'n0va', v: '3.1', d: 9754, l: 1032 , w: 'Добавляет прохожих на пляже и в центре Вайс-Сити, днём и вечером улицы выглядят живее.' },
  'stock305-wraps': { t: 'Stock 305: 12 новых винилов', c: 'Транспорт', img: 'car-stock305', size: '58 МБ', a: 'paintshop', v: '1.0', d: 1984, l: 233 , w: 'Добавляет Stock 305 двенадцать новых винилов. Их выбирают в покрасочной, как обычную раскраску.' },
  'kalaga-trails': { t: 'Тропы Калаги для мотоциклов', c: 'Карты и интерьеры', img: 'kalaga', size: '180 МБ', a: 'dirtline', v: '0.7', d: 2615, l: 318 , w: 'Прокладывает в лесах Калаги тропы для мотоциклов с трамплинами и спусками.' },
  'buggy-handling': { t: 'Багги: управление на грязи без заносов', c: 'Исправления', img: 'car-buggy', size: '1 МБ', a: 'n0va', v: '2.2', d: 4502, l: 410 , w: 'Меняет управление багги на грязи: машину меньше заносит, и она лучше держит траекторию.' },
  'stanier-taxi': { t: 'Stanier: такси Вайс-Сити 1986 года', c: 'Транспорт', img: 'car-stanier', size: '74 МБ', a: 'deltamods', v: '1.0', d: 3377, l: 402 , w: 'Добавляет такси Stanier в раскраске Вайс-Сити 1986 года. Машины ездят по городу и стоят на стоянках такси.' },
  'squalo-wake': { t: 'Пляж Оушен-Бич: толпа и спасатели днём', c: 'Скрипты и геймплей', img: 'vc-night-2', size: '9 МБ', a: 'saltline', v: '1.0', d: 1406, l: 187 , w: 'Днём на пляже Оушен-Бич больше отдыхающих, на вышках появляются спасатели.' },
  'club-crowd': { t: 'Клубы Вайс-Сити: полный танцпол каждую ночь', c: 'Скрипты и геймплей', img: 'city-night', size: '4 МБ', a: 'n0va', v: '1.6', d: 5833, l: 694 , w: 'Каждую ночь в клубах Вайс-Сити полный танцпол, а у входа очередь.' },

  /* Моды с GitHub под неофициальные ПК-порты. Совместимость, звёзды, лицензия, даты — из PortWatch (.work/pw-mods.json, 11.12.2026),
     шаги установки и проверка — из README репозиториев. Скачиваний и лайков у нас ещё нет: поля d и l не заданы, цифры не показываются.
     src — откуда мод; port — на чём работает; install / verify — цепочка установки; shots — картинки из репозитория. */
  'vise': { t: 'VISE: загрузчик модов и скриптов', c: 'Инструменты', img: 'vc-day-2', a: 'letilav0', v: '0.4.0',
    lede: 'Ставит моды на C++ и скрипты на Luau, в комплекте меню-трейнер.',
    wh: 'Что делает',
    w: 'VISE (VI Script Extender) загружает моды двух видов: плагины на C++ в файлах .asi и скрипты на Luau, которые подхватываются прямо в игре без перезапуска. В комплекте меню-трейнер vise-menu.asi. Работает только в одиночной игре без сети. Код открыт.',
    src: { kind: 'github', repo: 'letilav0/VISE', tag: 'v0.4.0', at: '2026-12-11', stars: 157, licence: 'MIT', author: 'letilav0', claimed: false },
    port: { build: '1.0.2.1', at: '2026-12-11',
      runs: [['LarpCity', 9, 9], ['Smoothlarp', 3, 3], ['larp-amd', 3, 3], ['Gimmzy', 2, 2], ['victory-bogdy', 1, 1], ['Vodka', 1, 1]],
      claimed: ['LARPSLOP', 'ReVIctory', 'VIctory', 'Vesper', 'Foxhound', 'Darner', 'Ocean Drive'] },
    install: [
      { h: 'Раннер на версии 1.0.2.1', t: 'Подойдёт любой из списка выше. Файлы VISE кладутся рядом с exe раннера, папку с .rpf-файлами игры трогать не нужно.' },
      { h: 'Ignition ставит VISE сам', t: 'Если запускаете larp или Darner через лаунчер <a href="mod.html?m=ignition">Ignition</a>, откройте вкладку Mods и включите «Mods on (VISE)». Ignition поставит VISE и будет его обновлять.' },
      { h: 'Или VISE вручную', t: 'Распакуйте <code>VISE-Runner-Bundle-…-windows-x64.zip</code> целиком и запустите <code>Install-VISE.cmd</code>. Или скопируйте <code>xinput1_4.dll</code>, <code>vise_core.dll</code>, <code>vise.ini</code> и папки <code>profiles</code>, <code>plugins</code>, <code>scripts</code> к exe раннера: у CNF-Larp это <code>Larp\\bin\\</code>, у VIctory папка с <code>victory.exe</code>.' },
      { h: 'Моды для VISE', t: 'Каждый вид файла в свою папку:', map: [
        ['<code>.asi</code>', '<code>plugins/</code>'],
        ['<code>.luau</code>', '<code>scripts/</code>, обновляются прямо в игре'],
        ['Замены файлов игры', '<code>mods/&lt;mount&gt;/&lt;путь&gt;</code>, например <code>mods/common/data/handling.meta</code>'],
      ], after: 'Чтобы отключить мод, перенесите его в <code>plugins/disabled/</code> или <code>scripts/disabled/</code>.' },
    ],
    verify: 'После первого запуска рядом с exe раннера появится <code>vise.log</code>. В нём должны быть строки <code>matched target image: build=\'1.0.2.1\'</code> и <code>loaded plugin \'vise-menu.asi\'</code>. Меню VISE открывается на F4 или Insert, на геймпаде Xbox RB и крестовина влево.' },

  'kerosene': { t: 'Kerosene: меню-трейнер для сюжетного режима', c: 'Инструменты', img: 'keys', a: 'ACDevkit', v: '0.10.2 alpha',
    lede: 'Трейнер для сюжета на версии 1.0.2.1, ставится одним install.bat.',
    wh: 'Что делает',
    w: 'Меню-трейнер для сюжетного режима GTA VI на версии игры 1.0.2.1. Автор поддерживает раннеры VIctory, foxhound, darner, larp и его форки, Ocean Drive и Vodka. Меню работает поверх ViceHook, он лежит в архиве.',
    src: { kind: 'github', repo: 'ACDevkit/Kerosene', tag: 'v0.10.2-alpha', at: '2026-12-10', stars: 360, licence: 'MIT', author: 'ACDevkit', claimed: false },
    port: { build: '1.0.2.1', at: '2026-12-11',
      runs: [['LarpCity', 12, 13], ['larp-amd', 6, 7], ['Gimmzy', 3, 3], ['MiniXS', 3, 3], ['Vodka', 2, 2]],
      claimed: ['VIctory', 'foxhound', 'darner', 'Ocean Drive', 'Nerr', 'bandaid'],
      needs: [{ slug: 'vicehook', name: 'ViceHook', t: '0.3.2, сборка larp-support. Уже лежит в архиве мода' }] },
    install: [
      { h: 'Раннер на версии 1.0.2.1', t: 'Проверенные раннеры в списке выше.' },
      { h: 'Архив под свой раннер', t: 'На странице релиза архивы разные для разных раннеров. Распакуйте свой и запустите <code>install.bat</code>: он сам найдёт папку игры или попросит путь, а заменённые файлы сохранит в <code>Kerosene-backup</code>.' },
      { h: 'Или вручную', t: 'Раннеры разложены по папкам по-разному:', map: [
        ['VIctory, foxhound, Ocean Drive', '<code>ViceHook.dll</code>, <code>Kerosene.asi</code> и папку <code>Kerosene</code> в <code>%LOCALAPPDATA%\\victory\\mods</code>'],
        ['larp и его форки', 'папки <code>bin</code> и <code>mods</code> из архива в папку larp, где лежит <code>series-x.cmd</code>'],
        ['Vodka', '<code>bin\\xinput1_4.dll</code> и папку <code>mods</code> рядом с <code>vodka.exe</code>'],
      ], after: 'В папке mods должна остаться одна копия Kerosene.' },
    ],
    verify: 'При запуске игры появится уведомление «Kerosene … ready» с клавишей меню. В <code>ViceHook.log</code> должна быть строка <code>overlay: ready</code>. Меню открывается на F4 в larp, larp-amd, LarpCity, MiniXS и Vodka, на F7 в VIctory, foxhound и Ocean Drive, на F6 в darner.' },

  'menyoo-dx12': { t: 'Menyoo DX12: трейнер и меню совместной игры', c: 'Инструменты', img: 'weapon-variants', a: 'joeplenty', v: '4.0.0',
    lede: 'Трейнер с оверлеем на DirectX 12, спунер объектов и общий мир для совместной игры.',
    wh: 'Что делает',
    w: 'Трейнер и оверлей на DirectX 12: настройки игрока и машин, телепорт, погода и время, спунер объектов со свободным перемещением. Есть режим совместной игры в общем мире по P2P и SDK для своих плагинов.',
    src: { kind: 'github', repo: 'joeplenty/menyoo-dx12', tag: 'v4.0.0', at: '2026-12-11', stars: 292, licence: 'своя', author: 'joeplenty', claimed: false },
    port: { build: '1.0.2.1', at: '2026-12-11',
      runs: [['LarpCity', 16, 18], ['larp-amd', 7, 8], ['MiniXS', 3, 3], ['Smoothlarp', 2, 2], ['Gimmzy', 1, 1], ['thanos-larp', 0, 1]] },
    shots: [{ src: 'https://raw.githubusercontent.com/joeplenty/menyoo-dx12/main/docs/screenshots/ui_01_overview.png', alt: 'Меню Menyoo DX12: главный раздел, настройки игрока и выживание' }],
    install: [
      { h: 'Раннер на версии 1.0.2.1', t: 'Проверенные раннеры в списке выше.' },
      { h: 'Архив с релиза', t: 'Скачайте <code>Menyoo-DX12-…-Windows-x64.zip</code> со страницы релиза, а не кнопкой Code на главной репозитория, и распакуйте.' },
      { h: 'Install-Menyoo.cmd', t: 'Запустите <code>Install-Menyoo.cmd</code>, выберите [1] Trainer, [2] Online Co-Op или [3] Both и укажите папку раннера или лаунчера.' },
      { h: 'Или вручную', t: 'Переименуйте <code>dxgi.dll</code> в <code>MenyooDX12.dll</code> и положите в папку <code>mods\\</code> раннера вместе с папкой <code>menyooStuff\\</code>.' },
    ],
    verify: 'Запустите игру и нажмите F7, на геймпаде RB и крестовина вниз. Если уже стоит ReShade или OptiScaler со своим <code>dxgi.dll</code>, Menyoo подключится вместе с ними.' },

  /* Инструменты, на которые ссылаются моды выше. Ignition есть в PortWatch (звёзды, лицензия, релиз, отметки);
     ViceHook в PortWatch нет: только назначение из описания репозитория и ссылка, без цифр, версии и даты. */
  'ignition': { t: 'Ignition: лаунчер для larp и Darner', c: 'Инструменты', img: 'city-night', a: 'zro-zro-zro-zro', v: '1.14.2',
    lede: 'Неофициальный лаунчер для Windows, запускает раннеры larp и Darner.',
    wh: 'Что делает',
    w: 'Лаунчер для раннеров larp и Darner, которые запускают сборку GTA VI для Xbox Series на Windows. Во вкладке Mods включается VISE: Ignition ставит его сам и обновляет. Фанатский проект, с Rockstar Games не связан.',
    src: { kind: 'github', repo: 'zro-zro-zro-zro/Ignition', tag: 'v1.14.2', at: '2026-12-10', stars: 56, licence: 'MIT', author: 'zro-zro-zro-zro', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 3, 3]] },
    shots: [{ src: 'https://raw.githubusercontent.com/zro-zro-zro-zro/Ignition/main/docs/play.png', alt: 'Окно лаунчера Ignition' }] },

  'vicehook': { t: 'ViceHook: скрипт-хук и загрузчик плагинов', c: 'Инструменты', img: 'vc-night-2', a: '0x000NULL',
    lede: 'Загружает плагины .asi в сюжетном режиме, на нём построен Kerosene.',
    wh: 'Что делает',
    w: 'Скрипт-хук для сюжетного режима GTA VI без сети под раннером VIctory: загружает плагины в файлах .asi, в комплекте меню-трейнер ViceMenu, консоль и SDK для своих плагинов. На ViceHook построен Kerosene, нужная сборка уже лежит в его архиве.',
    src: { kind: 'github', repo: '0x000NULL/vicehook', author: '0x000NULL', claimed: false } },
};
// неразрывный пробел после коротких слов и чисел: «с новыми», «6 моделей» не рвутся по строкам
(function () {
  var nb = function (t) { return t && t.replace(/(?<=^|[\s(« ])([а-яёa-z\d]{1,3}) /gi, '$1 '); };
  for (var k in window.MODS) {
    var m = window.MODS[k]; m.t = nb(m.t); m.w = nb(m.w); m.lede = nb(m.lede); m.verify = nb(m.verify);
    (m.install || []).forEach(function (s) { s.t = nb(s.t); s.after = nb(s.after); });
  }
})();
