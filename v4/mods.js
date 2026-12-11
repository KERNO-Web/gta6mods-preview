// Данные модов (макет). Грузится в <head>, чтобы кадр страницы мода стоял уже в первом кадре перелёта.
// Только настоящие моды: PortWatch (.work/pw-mods.json, 11.12.2026) и README репозиториев. Демо-моды удалены 11.12.
// Скачиваний и лайков у нас ещё нет: полей d и l нет, цифры не показываются. Звёзды — с GitHub.
//   c — категория (из MOD_CATS); pic — обложка: копия gh.image из PortWatch в ../img/gh/ (на сайте её кеширует сервер);
//   fit — обложка-логотип: вписывается целиком на ровный фон, а не обрезается; нет pic — ровная заглушка с названием.
//   src — откуда мод; port — на чём работает (отметки игроков PortWatch: [раннер, работает, всего]);
//   install / verify — цепочка установки по README; shots — картинки из репозитория.

// категории в порядке каталога; slug — в адресе ?cat=
window.MOD_CATS = [
  ['launchers', 'Лаунчеры'],
  ['gameplay', 'Персонажи и геймплей'],
  ['loaders', 'Загрузчики модов'],
  ['menus', 'Меню и трейнеры'],
  ['utils', 'Утилиты'],
  ['coop', 'Совместная игра'],
  ['graphics', 'Графика'],
];

window.MODS = {
  'vise': { t: 'VISE: загрузчик модов и скриптов', c: 'Загрузчики модов', pic: 'gh/vise.jpg', a: 'letilav0', v: '0.4.0',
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

  'kerosene': { t: 'Kerosene: меню-трейнер для сюжетного режима', c: 'Меню и трейнеры', pic: 'gh/kerosene.png', fit: 1, a: 'ACDevkit', v: '0.10.2 alpha',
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

  'menyoo-dx12': { t: 'Menyoo DX12: трейнер и меню совместной игры', c: 'Меню и трейнеры', pic: 'gh/menyoo-dx12.jpg', a: 'joeplenty', v: '4.0.0',
    lede: 'Трейнер с оверлеем на DirectX 12, спунер объектов и общий мир для совместной игры.',
    wh: 'Что делает',
    w: 'Трейнер и оверлей на DirectX 12: настройки игрока и машин, телепорт, погода и время, спунер объектов со свободным перемещением. Есть режим совместной игры в общем мире по P2P и SDK для своих плагинов.',
    src: { kind: 'github', repo: 'joeplenty/menyoo-dx12', tag: 'v4.0.0', at: '2026-12-11', stars: 292, licence: 'своя', author: 'joeplenty', claimed: false },
    port: { build: '1.0.2.1', at: '2026-12-11',
      runs: [['LarpCity', 16, 18], ['larp-amd', 7, 8], ['MiniXS', 3, 3], ['Smoothlarp', 2, 2], ['Gimmzy', 1, 1], ['thanos-larp', 0, 1]] },
    install: [
      { h: 'Раннер на версии 1.0.2.1', t: 'Проверенные раннеры в списке выше.' },
      { h: 'Архив с релиза', t: 'Скачайте <code>Menyoo-DX12-…-Windows-x64.zip</code> со страницы релиза, а не кнопкой Code на главной репозитория, и распакуйте.' },
      { h: 'Install-Menyoo.cmd', t: 'Запустите <code>Install-Menyoo.cmd</code>, выберите [1] Trainer, [2] Online Co-Op или [3] Both и укажите папку раннера или лаунчера.' },
      { h: 'Или вручную', t: 'Переименуйте <code>dxgi.dll</code> в <code>MenyooDX12.dll</code> и положите в папку <code>mods\\</code> раннера вместе с папкой <code>menyooStuff\\</code>.' },
    ],
    verify: 'Запустите игру и нажмите F7, на геймпаде RB и крестовина вниз. Если уже стоит ReShade или OptiScaler со своим <code>dxgi.dll</code>, Menyoo подключится вместе с ними.' },

  /* ViceHook в PortWatch нет: только назначение из описания репозитория и ссылка, без цифр, версии, даты и обложки */
  'vicehook': { t: 'ViceHook: скрипт-хук и загрузчик плагинов', c: 'Загрузчики модов', a: '0x000NULL',
    lede: 'Загружает плагины .asi в сюжетном режиме, на нём построен Kerosene.',
    wh: 'Что делает',
    w: 'Скрипт-хук для сюжетного режима GTA VI без сети под раннером VIctory: загружает плагины в файлах .asi, в комплекте меню-трейнер ViceMenu, консоль и SDK для своих плагинов. На ViceHook построен Kerosene, нужная сборка уже лежит в его архиве.',
    src: { kind: 'github', repo: '0x000NULL/vicehook', author: '0x000NULL', claimed: false } },

  /* ---------- из PortWatch: самые заметные по звёздам GitHub и отметкам игроков (11.12.2026). Описание — перевод описания репозитория ---------- */
  'americaslauncher': { t: 'AmericasLauncher: установка и запуск ПК-портов', c: 'Лаунчеры', pic: 'gh/americaslauncher.jpg', a: 'isaac-btw', v: '2.7.1',
    lede: 'Сам ставит, обновляет, собирает и запускает слои совместимости для сборки Xbox Series.',
    wh: 'Что делает',
    w: 'Лаунчер для Windows: сам ставит, обновляет, собирает и запускает слои совместимости, на которых сборка GTA VI для Xbox Series X|S работает на ПК. Внутри есть отслеживание прогресса портов.',
    src: { kind: 'github', repo: 'isaac-btw/AmericasLauncher', tag: 'v2.7.1', at: '2026-12-11', stars: 2955, licence: 'GPL-3.0', author: 'isaac-btw', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 21, 21], ['larp-amd', 6, 6], ['fatality', 1, 1], ['larp-xmem', 1, 1], ['MiniXS', 1, 1]] } },

  'launcher-do-rafa': { t: 'Launcher do Rafa: свежая версия порта', c: 'Лаунчеры', pic: 'gh/launcher-do-rafa.png', fit: 1, a: 'RParagon', v: '3.1.37',
    lede: 'Держит версию порта свежей для видеокарт NVIDIA и AMD. Файлов игры не содержит.',
    wh: 'Что делает',
    w: 'Лаунчер с открытым кодом: следит, чтобы версия порта была свежей, под видеокарту NVIDIA или AMD, и хранит копии прошлых релизов. Файлов игры в нём нет. Описание у автора на португальском.',
    src: { kind: 'github', repo: 'RParagon/Launcher-do-rafa', tag: 'launcher-v3.1.37', at: '2026-12-11', stars: 669, licence: 'своя', author: 'RParagon', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 1, 1], ['larp-amd', 1, 1], ['MiniXS', 1, 1], ['victory-bogdy', 1, 1], ['victory-rx580', 1, 1], ['VIctory-xmem', 1, 1]] } },

  'protagonist-swap-mod': { t: 'Protagonist Swap: играть за второстепенного персонажа', c: 'Персонажи и геймплей', pic: 'gh/protagonist-swap-mod.jpg', a: 'Sweet-Victory', v: 'alpha 2.1',
    lede: 'Любой персонаж сюжета вместо Люсии или Джейсона, меню на F5.',
    wh: 'Что делает',
    w: 'Заменяет Люсию или Джейсона любым персонажем сюжета: его лицо, тело, причёска и одежда, а движения, телефон, миссии и ролики остаются от героя. Один файл для Darner и CNF, меню открывается на F5.',
    src: { kind: 'github', repo: 'Sweet-Victory/protagonist-swap-mod', tag: 'alpha-2.1', at: '2026-12-09', stars: 94, licence: 'GPL-3.0', author: 'Sweet-Victory', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 3, 4], ['larp-amd', 1, 1]] } },

  'minixs-launcher': { t: 'MiniXS Launcher: лаунчер для раннера MiniXS', c: 'Лаунчеры', a: 'Androtim', v: '0.2.17',
    lede: 'Обновления в один клик и настройки под видеокарту и объём видеопамяти.',
    wh: 'Что делает',
    w: 'Лаунчер для раннера MiniXS, раньше назывался MiniVI-Launcher. Работает в Windows, в Linux пока бета: обновления в один клик, готовые настройки под видеокарту и объём видеопамяти, установка Agility SDK и апскейлеров, выгрузка логов без личных данных.',
    src: { kind: 'github', repo: 'Androtim/MiniXS-Launcher', tag: 'v0.2.17', at: '2026-12-10', stars: 44, licence: 'GPL-3.0', author: 'Androtim', claimed: false },
    port: { at: '2026-12-11', runs: [['MiniXS', 11, 11], ['LarpCity', 1, 1]] } },

  'kia-launcher': { t: 'Kira Launcher: установка и обновление раннеров', c: 'Лаунчеры', pic: 'gh/kia-launcher.jpg', a: 'realBritakee', v: '1.4.0',
    lede: 'Ставит сборки раннеров других авторов, обновляет их и проверяет, готов ли ПК.',
    wh: 'Что делает',
    w: 'Лаунчер для Windows под фанатские ПК-сборки GTA VI: ставит сборки раннеров других авторов, держит их обновлёнными, запускает игру с выбранной и проверяет, готов ли компьютер.',
    src: { kind: 'github', repo: 'realBritakee/Kira-Launcher', tag: 'v1.4.0', at: '2026-12-11', stars: 4, licence: 'GPL-3.0', author: 'realBritakee', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 4, 4], ['larp-amd', 3, 3], ['Gimmzy', 2, 2], ['MiniXS', 2, 2], ['ctavi', 1, 1], ['DarlingLucia', 1, 1], ['DelusionFix', 1, 1], ['fatality', 1, 1], ['Flint-VI', 1, 1], ['GTA-VI-PORT-LATOR', 1, 1], ['JustCity', 1, 1], ['K0rruptt', 1, 1], ['Smoothlarp', 1, 1], ['larp-xmem', 1, 1], ['victory-rx580', 1, 1], ['VIctory-SandBar', 1, 1], ['victory-sauque1', 1, 1], ['ReVive', 1, 1], ['VIvid-8GB', 1, 1], ['Vodka', 1, 1]] } },

  'modmee-character-editor': { t: 'Modmee: редактор персонажа прямо в игре', c: 'Персонажи и геймплей', pic: 'gh/modmee-character-editor.png', fit: 1, a: 'Modmee', v: '0.30.0',
    lede: 'Ползунки тела, посадка одежды и готовые образы. Открывается на F5.',
    wh: 'Что делает',
    w: 'Редактор персонажа в игре. На F5 (на геймпаде зажать RB и нажать крестовину вправо) открываются ползунки тела с названиями из самой игры, размер, посадка одежды, тон кожи, причёски, макияж и татуировки из игры. Работает как плагин VISE.',
    src: { kind: 'github', repo: 'Modmee/modmee-character-editor', tag: 'v0.30.0', at: '2026-12-11', stars: 42, licence: 'GPL-3.0', author: 'Modmee', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 3, 3], ['victory-bogdy', 1, 1], ['larp-amd', 0, 3]],
      needs: [{ slug: 'vise', name: 'VISE', t: 'редактор работает как его плагин' }] } },

  '4-players-co-op': { t: '4 Players Co-op: сюжет на 2\u2060-\u20604 игроков', c: 'Совместная игра', pic: 'gh/4-players-co-op.jpg', a: 'vyksav', v: '1.0.0',
    lede: 'Совместное прохождение сюжета на одном ПК или по сети через Parsec.',
    wh: 'Что делает',
    w: 'Превращает сюжетный режим в совместную игру на 2, 3 или 4 игроков: на одном компьютере или по сети через Parsec.',
    src: { kind: 'github', repo: 'vyksav/4PlayersCoop', tag: 'v1.0.0', at: '2026-12-09', stars: 49, licence: 'GPL-3.0', author: 'vyksav', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 1, 1]] } },

  'victory-launcher': { t: 'VIctory Launcher: сборка и запуск форков VIctory', c: 'Лаунчеры', pic: 'gh/victory-launcher.jpg', a: 'DismalWraps', v: '1.7.1',
    lede: 'Скачивает, собирает и запускает VIctory и его форки, показывает FPS каждого на вашем ПК.',
    wh: 'Что делает',
    w: 'Окно, в котором можно скачать, собрать, подготовить и запустить VIctory и его форки в Windows и посмотреть, с какой частотой кадров каждый из них идёт на вашем компьютере.',
    src: { kind: 'github', repo: 'DismalWraps/VIctory-Launcher', tag: 'v1.7.1', at: '2026-12-10', stars: 54, licence: 'GPL-3.0', author: 'DismalWraps', claimed: false } },

  'ember-launcher': { t: 'Ember: лаунчер под видеокарты AMD и NVIDIA', c: 'Лаунчеры', pic: 'gh/ember-launcher.jpg', a: 'HeavyFeetDev', v: '1.13.0',
    lede: 'Находит, ставит и запускает фанатские сборки, подобранные под вашу видеокарту.',
    wh: 'Что делает',
    w: 'Лаунчер совместимости, сделанный в первую очередь под Radeon: находит, ставит и запускает фанатские сборки для Xbox Series, подобранные под видеокарту AMD или NVIDIA.',
    src: { kind: 'github', repo: 'HeavyFeetDev/ember-launcher', tag: 'v1.13.0', at: '2026-12-11', stars: 2, licence: 'GPL-3.0', author: 'HeavyFeetDev', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 2, 2], ['larp-amd', 2, 2], ['MiniXS', 2, 2], ['Vodka', 1, 1], ['kestrel-next', 1, 1], ['larp-xmem', 1, 1], ['victory-bogdy', 1, 1], ['victory-rx580', 1, 1], ['VIctory-SandBar', 1, 1], ['VIctory-xmem', 1, 1], ['ReVive', 1, 1]] } },

  'meritline': { t: 'Meritline: достижения поверх игры', c: 'Утилиты', pic: 'gh/meritline.jpg', a: 'iamdopamine',
    lede: 'Оверлей достижений, как на консоли, с отслеживанием на лету и управлением с геймпада.',
    wh: 'Что делает',
    w: 'Лёгкий оверлей достижений для фанатских ПК-сборок GTA VI: возвращает достижения как на консоли, следит за ними на лету, сам переводит интерфейс и работает с геймпадом Xbox. Релизов у автора пока нет, только код в репозитории.',
    src: { kind: 'github', repo: 'iamdopamine/Meritline', at: '2026-12-10', stars: 31, licence: 'своя', author: 'iamdopamine', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 1, 1], ['Vodka', 1, 1]] } },

  'vicecam': { t: 'ViceCam: свободная камера, телепорт и замер FPS', c: 'Утилиты', pic: 'gh/vicecam.jpg', a: 'PEVsufferer', v: '1.1.0',
    lede: 'Плагин .asi на DirectX 12: свободная камера, телепорт и замер производительности.',
    wh: 'Что делает',
    w: 'Плагин .asi на DirectX 12: свободная камера, телепорт и замер производительности с оверлеем. Управлять можно с геймпада и с клавиатуры одновременно, маршруты по точкам сохраняются.',
    src: { kind: 'github', repo: 'PEVsufferer/ViceCam', tag: 'v1.1.0', at: '2026-12-10', stars: 6, licence: 'GPL-3.0', author: 'PEVsufferer', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 1, 1], ['Gimmzy', 1, 1], ['JustCity', 1, 1], ['MiniXS', 1, 1]] } },

  'hdr-larp': { t: 'hdr-larp: HDR для larp и его форков', c: 'Графика', a: 'sov87', v: '1.2.1',
    lede: 'Дополнение для ReShade 6.8 и новее: включает и чинит HDR10 и scRGB.',
    wh: 'Что делает',
    w: 'Дополнение для ReShade 6.8 и новее (файл larp-hdr.addon64): включает и исправляет родной вывод HDR10 и scRGB в larp и раннерах на его основе, в том числе в larp-dilih и других форках на D3D12.',
    src: { kind: 'github', repo: 'sov87/hdr-larp', tag: 'v1.2.1', at: '2026-12-08', stars: 19, licence: 'GPL-3.0', author: 'sov87', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 2, 2]] } },

  'vicki-mod': { t: 'Vicki Mod: весь сюжет за Вики вместо Люсии', c: 'Персонажи и геймплей', pic: 'gh/vicki-mod.jpg', a: 'Sweet-Victory', v: 'alpha 5.0',
    lede: 'Её лицо, веснушки, татуировки, причёски и одежда, миссии и ролики без изменений.',
    wh: 'Что делает',
    w: 'Вся игра за Вики вместо Люсии: её лицо, веснушки, татуировки, причёски и одежда, а движения, голос, телефон, миссии и ролики остаются от Люсии. Джейсон не меняется. Мод сделан правкой исходного кода Darner.',
    src: { kind: 'github', repo: 'Sweet-Victory/vicki-mod', tag: 'alpha-5.0', at: '2026-12-10', stars: 19, licence: 'GPL-3.0', author: 'Sweet-Victory', claimed: false } },

  /* Ignition: звёзды, лицензия, релиз и отметки из PortWatch */
  'ignition': { t: 'Ignition: лаунчер для larp и Darner', c: 'Лаунчеры', pic: 'gh/ignition.jpg', a: 'zro-zro-zro-zro', v: '1.14.2',
    lede: 'Неофициальный лаунчер для Windows, запускает раннеры larp и Darner.',
    wh: 'Что делает',
    w: 'Лаунчер для раннеров larp и Darner, которые запускают сборку GTA VI для Xbox Series на Windows. Во вкладке Mods включается VISE: Ignition ставит его сам и обновляет. Фанатский проект, с Rockstar Games не связан.',
    src: { kind: 'github', repo: 'zro-zro-zro-zro/Ignition', tag: 'v1.14.2', at: '2026-12-10', stars: 56, licence: 'MIT', author: 'zro-zro-zro-zro', claimed: false },
    port: { at: '2026-12-11', runs: [['LarpCity', 3, 3]] } },
};

// обложка мода: адрес картинки или '' (тогда заглушка). Нужна в <head> (кадр шапки мода ставится до отрисовки)
window.modPic = function (m) { return m && m.pic ? '../img/' + m.pic : ''; };

// неразрывный пробел после коротких слов и чисел: «с новыми», «6 моделей» не рвутся по строкам
(function () {
  var nb = function (t) { return t && t.replace(/(?<=^|[\s(« ])([а-яёa-z\d]{1,3}) /gi, '$1 '); };
  for (var k in window.MODS) {
    var m = window.MODS[k]; m.t = nb(m.t); m.w = nb(m.w); m.lede = nb(m.lede); m.verify = nb(m.verify);
    (m.install || []).forEach(function (s) { s.t = nb(s.t); s.after = nb(s.after); });
  }
})();
