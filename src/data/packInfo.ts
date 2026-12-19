import type { CleanupAction, ModDirectoryItem, PackModAction } from '../types/quest';

export const NEW_MODS_TO_ADD: PackModAction[] = [
  {
    id: 'add-acc-compat',
    name: 'Accessories Compatibility Layer',
    version: '0.1.13 (1.21–1.21.1)',
    description:
      'Обязательный мост совместимости между Accessories и Trinkets (плюс Curios). Убирает конфликты слотов для колец, артефактов и рюкзака.',
    dependencies: 'Accessories, Trinkets, oωo (уже стоят)',
    url: 'https://modrinth.com/mod/accessories-compatibility-layer/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-polymorph',
    name: 'Polymorph',
    version: '1.2.0+1.21.1',
    description:
      'Добавляет переключатель результата крафта в верстаке и печах, если у двух модов совпал один и тот же рецепт.',
    dependencies: 'Fabric API (уже стоит)',
    url: 'https://modrinth.com/mod/polymorph/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-controlling',
    name: 'Controlling',
    version: '19.0.7',
    description:
      'Поиск по клавишам и фильтр конфликтующих назначений в меню управления. Незаменим на ~200 модах.',
    dependencies: 'Searchables (ниже)',
    url: 'https://modrinth.com/mod/controlling/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-searchables',
    name: 'Searchables',
    version: '1.0.2',
    description: 'Библиотека-зависимость для работы поиска внутри мода Controlling.',
    dependencies: 'Fabric API (уже стоит)',
    url: 'https://modrinth.com/mod/searchables/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-modernfix',
    name: 'ModernFix',
    version: '5.25.1+mc1.21.1',
    description:
      'Ускоряет запуск сборки, заметно снижает расход ОЗУ и исправляет множество проблем производительности. Отлично дополняет FerriteCore и Lithium.',
    dependencies: 'Без лишних зависимостей',
    url: 'https://modrinth.com/mod/modernfix/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-chunky',
    name: 'Chunky',
    version: 'актуальная под 1.21.1 Fabric',
    description:
      'Предгенерация чанков вокруг базы/спавна, чтобы убрать фризы при полётах между замками Dungeons Arise, Structory и YUNG\'s.',
    dependencies: 'Без лишних зависимостей',
    url: 'https://modrinth.com/mod/chunky/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-esf',
    name: 'Entity Sound Features (ESF)',
    version: '0.8.2-fabric-1.21',
    description:
      'Поддержка кастомных и вариативных звуков мобов в формате OptiFine/ETF — дополняет уже стоящие EMF и ETF.',
    dependencies: 'ETF / EMF (уже стоят)',
    url: 'https://modrinth.com/mod/entity-sound-features/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-eqcompare',
    name: 'Equipment Compare',
    version: '1.3.13',
    description:
      'Показывает всплывающее сравнение наведённой вещи с тем, что надето сейчас — идеально с Tiered More и Simply Swords.',
    dependencies: 'Iceberg, Forge Config API Port (уже стоят)',
    url: 'https://modrinth.com/mod/equipment-compare/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-debugify',
    name: 'Debugify',
    version: '1.21.1+1.1',
    description: 'Исправляет десятки старых ванильных багов 1.21.1 без изменения геймплея.',
    dependencies: 'Fabric API, YACL (уже стоят)',
    url: 'https://modrinth.com/mod/debugify/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-altcurrent',
    name: 'Alternate Current',
    version: 'mc1.21-1.9.0',
    description: 'Быстрый и экономичный алгоритм редстоун-пыли, снижает нагрузку на TPS.',
    dependencies: 'Без лишних зависимостей',
    url: 'https://modrinth.com/mod/alternate-current/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-spark',
    name: 'spark',
    version: '1.10.109-fabric',
    description: 'Лёгкий профайлер: команда /spark помогает точно найти источник лагов или утечек памяти.',
    dependencies: 'Без лишних зависимостей',
    url: 'https://modrinth.com/mod/spark/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-footsteps',
    name: 'Presence Footsteps',
    version: '1.11.2+1.21',
    description:
      'Атмосферные звуки шагов, зависящие от материала пола и скорости. Шикарно звучит с Sound Physics Remastered.',
    dependencies: 'Fabric API (уже стоит)',
    url: 'https://modrinth.com/mod/presence-footsteps/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-itemborders',
    name: 'Item Borders',
    version: '1.2.5',
    description:
      'Цветные рамки редкости вокруг предметов в инвентаре — моментально отличает эпический лут от обычного.',
    dependencies: 'Iceberg, Prism (уже стоят)',
    url: 'https://modrinth.com/mod/item-borders/versions?g=1.21.1&l=fabric',
  },
  {
    id: 'add-emi-alt',
    name: 'EMI (опционально вместо REI/JEI)',
    version: '1.1.22+1.21.1+fabric',
    description:
      'Замена отсутствующего на Fabric 1.21.1 мода AE2: Crafting Tree — содержит встроенное дерево рецептов для AE2 и Tech Reborn.',
    dependencies: 'Только ВМЕСТО REI и JEI (не вместе!)',
    url: 'https://modrinth.com/mod/emi/versions?g=1.21.1&l=fabric',
    note: 'Если оставляете REI, EMI НЕ ставьте — они конфликтуют.',
  },
];

export const CLEANUP_ACTIONS: CleanupAction[] = [
  {
    id: 'cln-sodium-iris',
    severity: 'critical',
    title: 'Согласовать версии Sodium и Iris',
    files: ['sodium-fabric-0.6.5+mc1.21.1.jar', 'iris-fabric-1.8.1+mc1.21.1.jar'],
    action: 'Откатить Sodium до 0.6.1 либо обновить Iris до свежей версии под Sodium 0.6.5+.',
    reason: 'Iris 1.8.1 требует Sodium 0.6.1; Fabric Loader заблокирует запуск с 0.6.5.',
  },
  {
    id: 'cln-jei-rei',
    severity: 'critical',
    title: 'Оставить только один просмотрщик рецептов',
    files: [
      'jei-1.21.1-fabric-19.76.1.484.jar',
      'RoughlyEnoughItems-16.0.799-fabric.jar',
      'mezz_config-1.21.1-fabric-0.7.5.jar',
    ],
    action: 'Удалить JEI (и mezz_config, если никто другой его не требует). Оставить REI — либо заменить оба на EMI.',
    reason: 'JEI и REI конфликтуют по интерфейсу, а ae2-fabricated на 1.21.1 нативно поддерживает именно REI и EMI.',
  },
  {
    id: 'cln-dupes',
    severity: 'critical',
    title: 'Удалить дубликаты библиотек и старую версию аддона',
    files: [
      'cardinal-components-api-6.1.3 (1).jar',
      'fzzy_config-0.7.7+1.21 (1).jar',
      'kevs-tieredz-modifiers-1.0.8.1.jar',
    ],
    action: 'Удалить файлы с (1) и старую версию kevs-tieredz-modifiers-1.0.8.1.jar (оставить 1.1.7).',
    reason: 'Дубликаты и разные версии одного мода приводят к ошибкам загрузки или тихим багам.',
  },
  {
    id: 'cln-smoothscroll',
    severity: 'warning',
    title: 'Убрать второй мод на плавную прокрутку',
    files: ['SmoothScrollingRefurbished+1.21-1.1.4.jar', 'smoothscroll-2.2.1-1.21.1.jar'],
    action: 'Оставить smoothscroll (больше функций: чат, хотбар, списки), удалить SmoothScrollingRefurbished.',
    reason: 'Два мода перехватывают одни и те же миксины прокрутки списков и меню.',
  },
  {
    id: 'cln-byg-config',
    severity: 'warning',
    title: 'Отключить Незер/Энд в конфиге Oh The Biomes We\'ve Gone',
    files: ['Oh-The-Biomes-Weve-Gone-Fabric-2.6.4.jar', 'better-nether-21.0.11.jar', 'better-end-21.0.11.jar'],
    action: 'В конфиге BYG отключить генерацию его биомов в Аду и Энде.',
    reason: 'Так BetterNether и BetterEnd не столкнутся с генератором TerraBlender на границах чанков.',
  },
  {
    id: 'cln-junk',
    severity: 'cleanup',
    title: 'Почистить ярлык и отключённые файлы',
    files: [
      'Gobber2-Fabric-1.21.1-2.10.28 (1).jar.lnk',
      'dashloader-5.1.0-beta.8+1.21.1.jar.disabled',
      'tiered-1.3.7.jar.disabled',
    ],
    action: 'Удалить ярлык Windows (.lnk) и неиспользуемые .disabled файлы для порядка в папке mods.',
    reason: 'Не влияют на игру напрямую, но мешают диагностике сборки.',
  },
];

export const MOD_DIRECTORY: ModDirectoryItem[] = [
  // RPG & Combat
  { id: 'd-bc', name: 'Better Combat', group: 'RPG и боёвка', role: 'Комбо-атаки, радиус и двуручный бой.', status: 'active' },
  { id: 'd-cs', name: 'Critical Strike', group: 'RPG и боёвка', role: 'Статы шанса и множителя критического удара.', status: 'active' },
  { id: 'd-tm', name: 'Tiered More + Kev\'s TieredZ', group: 'RPG и боёвка', role: '160+ положительных аффиксов и перековка снаряжения.', status: 'active' },
  { id: 'd-kap', name: 'Kev\'s Attributes Panel', group: 'RPG и боёвка', role: 'Окно всех RPG-характеристик персонажа в инвентаре.', status: 'active' },
  { id: 'd-ss', name: 'Simply Swords + Simply More', group: 'RPG и боёвка', role: 'Катаны, глефы, парные клинки и уникальные рунные мечи.', status: 'active' },
  { id: 'd-slw', name: 'Soulslike Weaponry + Soulscraft', group: 'RPG и боёвка', role: 'Легендарное оружие и атмосфера в духе Dark Souls.', status: 'active' },
  { id: 'd-kn', name: 'Knaves\' Needs', group: 'RPG и боёвка', role: 'Дополнительные варианты оружия из материалов других модов.', status: 'active' },
  { id: 'd-bows', name: 'Simply Bows + Too Many Bows', group: 'RPG и боёвка', role: 'Десятки особых луков с эффектами.', status: 'active' },
  { id: 'd-sp', name: 'Spell Engine + Spell Power', group: 'RPG и боёвка', role: 'Платформа заклинаний, книг и силы магии.', status: 'active' },
  { id: 'd-art', name: 'Artifacts + Jewelry', group: 'RPG и боёвка', role: 'Кольца, амулеты и пассивные реликвии.', status: 'active' },
  { id: 'd-acc', name: 'Accessories + Trinkets', group: 'RPG и боёвка', role: 'Слоты под бижутерию и рюкзак.', status: 'active' },
  { id: 'd-af', name: 'Alloy Forgery', group: 'RPG и боёвка', role: 'Мультиблочная плавильная кузница сплавов (тиры 1–3).', status: 'active' },
  { id: 'd-mm', name: 'Mythic Metals + Mythic Upgrades', group: 'RPG и боёвка', role: 'Десятки новых руд, слитков и эндгейм-броня.', status: 'active' },
  { id: 'd-gb', name: 'Gobber 2', group: 'RPG и боёвка', role: 'Очень сильная эндгейм-броня, кольца и инструменты.', status: 'active' },
  { id: 'd-wt', name: 'Warden Tools + DragonLoot', group: 'RPG и боёвка', role: 'Экипировка из Надзирателя и чешуи Дракона.', status: 'active' },

  // Dimensions & Bosses
  { id: 'd-bomd', name: 'Bosses of Mass Destruction', group: 'Измерения и боссы', role: '4 мировых босса (Lich, Void Blossom, Gauntlet, Obsidilith).', status: 'active' },
  { id: 'd-tf', name: 'Twilight Forest', group: 'Измерения и боссы', role: 'Сказочный лес со строгой цепочкой из 8 боссов.', status: 'active' },
  { id: 'd-dd', name: 'Deeper and Darker', group: 'Измерения и боссы', role: 'Портал в Древнем городе и мрачное измерение Otherside.', status: 'active' },
  { id: 'd-es', name: 'Eternal Starlight', group: 'Измерения и боссы', role: 'Звёздное измерение с хранителем врат и боссами.', status: 'active' },
  { id: 'd-pl', name: 'Paradise Lost', group: 'Измерения и боссы', role: 'Небесные острова в духе классического Aether.', status: 'active' },
  { id: 'd-adk', name: 'The Afterdark', group: 'Измерения и боссы', role: 'Подземное измерение без неба с богатыми рудами.', status: 'active' },
  { id: 'd-er', name: 'End Remastered', group: 'Измерения и боссы', role: '12 уникальных глаз вместо ванильных для входа в Энд.', status: 'active' },
  { id: 'd-te', name: 'True Ending', group: 'Измерения и боссы', role: 'Сложный многофазовый бой с Драконом Энда.', status: 'active' },

  // Tech & Space
  { id: 'd-tr', name: 'Tech Reborn', group: 'Технологии и космос', role: 'Классические механизмы, переработка руд, кабели и броня.', status: 'active' },
  { id: 'd-pw', name: 'Powah', group: 'Технологии и космос', role: 'Генераторы, Thermo Generator, батареи и беспроводная зарядка.', status: 'active' },
  { id: 'd-ae2', name: 'AE2 Fabricated', group: 'Технологии и космос', role: 'Цифровое хранилище ME-сеть и автокрафт (неоф. порт под Fabric).', status: 'active' },
  { id: 'd-cc', name: 'CC: Tweaked + Peripherals', group: 'Технологии и космос', role: 'Программируемые компьютеры Lua, мониторы и черепашки.', status: 'active' },
  { id: 'd-ad', name: 'Ad Astra + Giselle Addon', group: 'Технологии и космос', role: 'Ракеты, скафандры, Луна, Марс, Венера, Меркурий и Glacio.', status: 'active' },
  { id: 'd-br', name: 'Do a Barrel Roll + Toffy\'s Hooks', group: 'Технологии и космос', role: 'Реалистичная физика полёта на элитрах и крюк-кошка.', status: 'active' },

  // World & Structures
  { id: 'd-byg', name: 'Oh The Biomes We\'ve Gone', group: 'Мир и структуры', role: 'Крупный набор новых биомов и деревьев.', status: 'active' },
  { id: 'd-mb', name: 'Mystic\'s Biomes', group: 'Мир и структуры', role: 'Сказочные лесные и цветочные биомы.', status: 'active' },
  { id: 'd-bn', name: 'BetterNether + BetterEnd', group: 'Мир и структуры', role: 'Полная переработка биомов, руд и построек Ада и Энда.', status: 'active' },
  { id: 'd-da', name: 'When Dungeons Arise', group: 'Мир и структуры', role: 'Огромные замки, воздушные корабли и мегаданжи.', status: 'active' },
  { id: 'd-yung', name: 'YUNG\'s Structures', group: 'Мир и структуры', role: 'Обновлённые подземелья, шахты, крепости Ада и мосты.', status: 'active' },
  { id: 'd-st', name: 'Structory + Structory Towers', group: 'Мир и структуры', role: 'Атмосферные руины, башни и лагеря.', status: 'active' },
  { id: 'd-bv', name: 'Better Village + The Lost Castle', group: 'Мир и структуры', role: 'Улучшенные деревни и большой замок с лутом.', status: 'active' },
  { id: 'd-chunky', name: 'Chunky', group: 'Мир и структуры', role: 'Предгенерация мира для плавных полётов.', status: 'added' },

  // Mobs & Atmosphere
  { id: 'd-ovh', name: 'Creeper / Spider / Golem Overhaul', group: 'Мобы и атмосфера', role: 'Варианты мобов под биомы и полезные новые големы.', status: 'active' },
  { id: 'd-ill', name: 'Illager Invasion + Takes a Pillage', group: 'Мобы и атмосфера', role: 'Новые классы разбойников, рейды и аванпосты.', status: 'active' },
  { id: 'd-ha', name: 'Hybrid Aquatic + Naturalist', group: 'Мобы и атмосфера', role: 'Богатая фауна суши и океанов (звери, птицы, акулы).', status: 'active' },
  { id: 'd-spr', name: 'Sound Physics Remastered + Sounds', group: 'Мобы и атмосфера', role: 'Эхо в пещерах, затухание звука и обновлённый UI-звук.', status: 'active' },
  { id: 'd-ldl', name: 'LambDynamicLights + Subtle Effects', group: 'Мобы и атмосфера', role: 'Свет от факелов в руке и мелкие частицы окружения.', status: 'active' },
  { id: 'd-pf', name: 'Presence Footsteps', group: 'Мобы и атмосфера', role: 'Реалистичные звуки шагов по разным материалам.', status: 'added' },
  { id: 'd-esf', name: 'Entity Sound Features (ESF)', group: 'Мобы и атмосфера', role: 'Вариативные звуки мобов в паре с EMF и ETF.', status: 'added' },

  // Cozy & Decor
  { id: 'd-fd', name: 'Farmer\'s Delight + Chef\'s Delight', group: 'Уют, еда и декор', role: 'Продвинутая готовка, баффы Comfort и Nourishment.', status: 'active' },
  { id: 'd-vin', name: '[Let\'s Do] Vinery', group: 'Уют, еда и декор', role: 'Виноградники, бочки и выдержанные напитки с эффектами.', status: 'active' },
  { id: 'd-tide', name: 'Tide', group: 'Уют, еда и декор', role: 'Журнал рыболова, кастомные удочки и лавовая рыбалка.', status: 'active' },
  { id: 'd-cozy', name: 'Lucky\'s Cozyhome + Too Many Paintings', group: 'Уют, еда и декор', role: 'Мебель и расширенная коллекция картин.', status: 'active' },
  { id: 'd-pet', name: 'Adorable Hamster Pets + Punchy Puppies', group: 'Уют, еда и декор', role: 'Приручаемые хомяки на плечо и породистые щенки.', status: 'active' },

  // QoL & UI
  { id: 'd-ws', name: 'Waystones + JourneyMap', group: 'QoL и интерфейс', role: 'Телепорты по миру и миникарта с путевыми точками.', status: 'active' },
  { id: 'd-bp', name: 'Traveler\'s Backpack + YAGM', group: 'QoL и интерфейс', role: 'Рюкзак с баками/верстаком и надгробия при смерти.', status: 'active' },
  { id: 'd-ei', name: 'Enchanting Infuser + Universal Enchants', group: 'QoL и интерфейс', role: 'Выбор конкретных чар вручную и снятие ограничений.', status: 'active' },
  { id: 'd-poly', name: 'Polymorph', group: 'QoL и интерфейс', role: 'Переключение пересекающихся рецептов в верстаке.', status: 'added' },
  { id: 'd-ctrl', name: 'Controlling + Searchables', group: 'QoL и интерфейс', role: 'Поиск и фильтр конфликтующих клавиш управления.', status: 'added' },
  { id: 'd-eqc', name: 'Equipment Compare + Item Borders', group: 'QoL и интерфейс', role: 'Сравнение экипировки и рамки редкости предметов.', status: 'added' },
  { id: 'd-rei', name: 'Roughly Enough Items (REI)', group: 'QoL и интерфейс', role: 'Основной просмотрщик рецептов (оставить вместо JEI).', status: 'active' },
  { id: 'd-jei', name: 'JEI (удалить!)', group: 'QoL и интерфейс', role: 'Дублирует REI — вызывает конфликты и ломает AE2.', status: 'remove' },
  { id: 'd-ssr', name: 'Smooth Scrolling Refurbished (удалить!)', group: 'QoL и интерфейс', role: 'Дублирует smoothscroll — оставить только smoothscroll.', status: 'remove' },

  // Perf & Libs
  { id: 'd-sod', name: 'Sodium + Iris + GGTU', group: 'Оптимизация и библиотеки', role: 'Рендер, шейдеры и апскейлер (проверить совместимость версий!).', status: 'active' },
  { id: 'd-opt', name: 'Lithium + FerriteCore + EntityCulling + ImmediatelyFast', group: 'Оптимизация и библиотеки', role: 'Базовый стек FPS, физики и экономии памяти.', status: 'active' },
  { id: 'd-mfix', name: 'ModernFix + Debugify + Alternate Current + spark', group: 'Оптимизация и библиотеки', role: 'Быстрый старт, фиксы багов, редстоун и профайлер лагов.', status: 'added' },
  { id: 'd-libs', name: 'Accessories Compat + BCLib + TerraBlender + Iceberg + Balm + Moonlight', group: 'Оптимизация и библиотеки', role: 'Ключевые библиотеки и мосты, на которых держатся крупные моды.', status: 'added' },
];
