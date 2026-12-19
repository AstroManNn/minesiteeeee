import type { PackingKit, WikiArticle } from '../types/quest';

export const PACKING_KITS: PackingKit[] = [
  {
    id: 'kit-dragon',
    title: 'Эндер-дракон (True Ending)',
    group: 'Боссы',
    difficulty: 'Продвинутый',
    estimatedPrep: '20 мин',
    summary:
      'Сборы на переработанного дракона из True Ending: 12 разных глаз End Remastered, защита от падения и длительные баффы.',
    warning:
      'В рамку портала нельзя вставлять одинаковые глаза. Возьмите сразу 12 разных типов, иначе портал не откроется.',
    relatedChapterId: 'ch-explore',
    relatedQuestId: 'q-exp-dragon',
    sections: [
      {
        title: 'Вход и квест-предметы',
        items: [
          { id: 'dr-eyes', label: '12 уникальных глаз End Remastered', qty: '12 шт', critical: true },
          { id: 'dr-waystone', label: 'Waystone + Warp Stone (метка у портала)', qty: '1 шт', critical: true },
          { id: 'dr-bed', label: 'Кровать (сохраниться перед порталом)', qty: '1 шт' },
        ],
      },
      {
        title: 'Броня и оружие',
        items: [
          { id: 'dr-armor', label: 'Броня Mythic Metals / незерит (Protection IV)', qty: 'сет' },
          { id: 'dr-bow', label: 'Лук Simply Bows / Too Many Bows (Power V)', qty: '1 шт' },
          { id: 'dr-arrows', label: 'Стрелы (или Infinity на луке)', qty: '2 стака' },
          { id: 'dr-shield', label: 'Щит или оружие Better Combat с хорошим критом', qty: '1 шт' },
        ],
      },
      {
        title: 'Зелья, еда и спасение',
        items: [
          { id: 'dr-slowfall', label: 'Зелья Slow Falling (от подбрасываний)', qty: '4 шт', critical: true },
          { id: 'dr-water', label: 'Ведро воды (анти-эндермен и сейв от падения)', qty: '1 шт' },
          { id: 'dr-food', label: 'Сытная еда Farmer’s Delight + напиток Vinery', qty: '16+ шт' },
          { id: 'dr-bottles', label: 'Пустые стеклянные пузырьки (собрать дыхание)', qty: '8 шт' },
          { id: 'dr-blocks', label: 'Строительные блоки для подъёма к кристаллам', qty: '2 стака' },
        ],
      },
    ],
  },
  {
    id: 'kit-tf-chain',
    title: 'Поход в Twilight Forest (цепочка 1→8)',
    group: 'Боссы',
    difficulty: 'Средний',
    estimatedPrep: '15 мин',
    summary:
      'Универсальный комплект для прохождения всех 8 боссов Сумеречного леса без постоянных возвратов домой.',
    warning:
      'Порядок строгий: после Minoshroom обязательно съешьте Meef Stroganoff, иначе в логово Гидры не пустит барьер.',
    relatedChapterId: 'ch-realms',
    relatedQuestId: 'q-rlm-twilight',
    sections: [
      {
        title: 'Вход и навигация',
        items: [
          { id: 'tf-diamond', label: 'Алмаз (активировать портал 2×2 в воде)', qty: '1 шт', critical: true },
          { id: 'tf-magicmap', label: 'Материалы для Magic Map (перо, светящаяся пыль, бумага)', qty: 'на 2 карты', critical: true },
          { id: 'tf-waystone', label: 'Waystone (поставить прямо у выхода из портала)', qty: '1 шт' },
        ],
      },
      {
        title: 'Снаряжение для боссов',
        items: [
          { id: 'tf-shield', label: 'Щит (оглушает Нагу и отбивает снаряды)', qty: '1 шт', critical: true },
          { id: 'tf-bow', label: 'Лук + стрелы (для Ur-Ghast, Hydra и Snow Queen)', qty: '1 + 128 шт' },
          { id: 'tf-fire', label: 'Зелья огнестойкости (для Fire Swamp и Hydra)', qty: '3 шт' },
          { id: 'tf-ff', label: 'Ботинки с Feather Falling IV (от Alpha Yeti)', qty: '1 пара' },
          { id: 'tf-milk', label: 'Ведро молока / противоядие (болото и лабиринт)', qty: '1 шт' },
        ],
      },
      {
        title: 'Быт и лут',
        items: [
          { id: 'tf-backpack', label: 'Traveler’s Backpack (с апгрейдом места)', qty: '1 шт' },
          { id: 'tf-torches', label: 'Факелы (в тёмном лесу почти ничего не видно)', qty: '2 стака' },
          { id: 'tf-food', label: 'Долгая еда с регенерацией из Farmer’s Delight', qty: '32 шт' },
        ],
      },
    ],
  },
  {
    id: 'kit-bomd-overworld',
    title: 'Night Lich и Void Blossom (BOMD)',
    group: 'Боссы',
    difficulty: 'Средний',
    estimatedPrep: '10 мин',
    summary:
      'Подготовка к двум первым мировым боссам из Bosses of Mass Destruction — ледяной башне и подземному цветку.',
    relatedChapterId: 'ch-realms',
    relatedQuestId: 'q-rlm-bomd',
    sections: [
      {
        title: 'Компас-поиск',
        items: [
          { id: 'bo-soulstar', label: 'Soul Star (найдёт башню Night Lich)', qty: '4+ шт', critical: true },
          { id: 'bo-voidlily', label: 'Void Lily (укажет путь к Void Blossom)', qty: '4+ шт', critical: true },
        ],
      },
      {
        title: 'Боевая база',
        items: [
          { id: 'bo-bow', label: 'Дальнобойный лук (Лич летает между этажами)', qty: '1 шт' },
          { id: 'bo-hammer', label: 'Молот Just Hammers / топор (быстро сносить шипы)', qty: '1 шт' },
          { id: 'bo-milk', label: 'Молоко или очищение от яда (Void Blossom)', qty: '2 шт', critical: true },
          { id: 'bo-blocks', label: 'Прочные блоки (закрываться от лазеров и шипов)', qty: '1 стак' },
        ],
      },
    ],
  },
  {
    id: 'kit-bomd-endgame',
    title: 'Nether Gauntlet и Obsidilith (BOMD)',
    group: 'Боссы',
    difficulty: 'Эндгейм',
    estimatedPrep: '15 мин',
    summary:
      'Комплект на двух самых опасных боссов BOMD в Незере и на внешних островах Энда.',
    warning:
      'Obsidilith сбрасывает игрока в пустоту ударной волной — без Slow Falling и Ender Pearl идти крайне рискованно.',
    relatedChapterId: 'ch-realms',
    relatedQuestId: 'q-rlm-bomd',
    sections: [
      {
        title: 'Активация и перемещение',
        items: [
          { id: 'be-eye', label: 'Око Эндера (активировать пьедестал Obsidilith)', qty: '2 шт', critical: true },
          { id: 'be-pearls', label: 'Жемчуг Эндера или крюк Toffy’s Hooks', qty: '16 шт', critical: true },
          { id: 'be-blocks', label: 'Огнестойкие блоки (булыжник / обсидиан)', qty: '2 стака' },
        ],
      },
      {
        title: 'Защита и выживание',
        items: [
          { id: 'be-fireres', label: 'Зелья огнестойкости (8 мин — против Nether Gauntlet)', qty: '4 шт', critical: true },
          { id: 'be-slowfall', label: 'Зелья Slow Falling (против волн Obsidilith)', qty: '4 шт', critical: true },
          { id: 'be-gapple', label: 'Золотые яблоки или зелья мгновенного лечения', qty: '8 шт' },
          { id: 'be-totem', label: 'Тотем бессмертия + реликвии Artifacts на HP', qty: '1+ шт' },
        ],
      },
    ],
  },
  {
    id: 'kit-otherside',
    title: 'Deeper and Darker (Otherside)',
    group: 'Измерения',
    difficulty: 'Продвинутый',
    estimatedPrep: '15 мин',
    summary:
      'Всё, что нужно для открытия портала в Древнем городе и выживания среди акустических монстров Otherside.',
    warning:
      'Обязательно скрафтите Warden Helmet из Heart of the Deep и Echo Shards — без него на вас накладывается почти постоянная тьма.',
    relatedChapterId: 'ch-realms',
    relatedQuestId: 'q-rlm-deeper',
    sections: [
      {
        title: 'Вход в измерение',
        items: [
          { id: 'ot-heart', label: 'Heart of the Deep (выпадает с Warden)', qty: '1 шт', critical: true },
          { id: 'ot-shards', label: 'Echo Shards (для шлема и улучшения снаряжения)', qty: '8+ шт', critical: true },
          { id: 'ot-helmet', label: 'Warden Helmet (снимает эффект Darkness)', qty: '1 шт' },
        ],
      },
      {
        title: 'Тихая разведка и бой',
        items: [
          { id: 'ot-wool', label: 'Шерсть или ковры (двигаться бесшумно в городе)', qty: '1 стак' },
          { id: 'ot-hoes', label: 'Мотыга с Efficiency (быстро чистить sculk)', qty: '1 шт' },
          { id: 'ot-night', label: 'Зелья ночного зрения + факелы', qty: '3 шт + 2 стака' },
          { id: 'ot-waystone', label: 'Waystone для обратной телепортации', qty: '1 шт' },
        ],
      },
    ],
  },
  {
    id: 'kit-starlight',
    title: 'Eternal Starlight',
    group: 'Измерения',
    difficulty: 'Продвинутый',
    estimatedPrep: '12 мин',
    summary:
      'Сборы на встречу с Gatekeeper, вход через портал Orb of Prophecy и штурм Starlight Golem и Lunar Monstrosity.',
    relatedChapterId: 'ch-realms',
    relatedQuestId: 'q-rlm-starlight',
    sections: [
      {
        title: 'Доступ и навигация',
        items: [
          { id: 'es-orb', label: 'Orb of Prophecy (после победы над Gatekeeper)', qty: '1 шт', critical: true },
          { id: 'es-compass', label: 'Explorer’s Compass / метки JourneyMap', qty: '1 шт' },
          { id: 'es-waystone', label: 'Waystone у портала', qty: '1 шт' },
        ],
      },
      {
        title: 'Снаряжение и баффы',
        items: [
          { id: 'es-weapon', label: 'Сильное оружие Simply Swords / Soulslike (с аффиксом Tiered More)', qty: '1 шт' },
          { id: 'es-milk', label: 'Молоко или защита от яда (для Lunar Monstrosity)', qty: '2 шт', critical: true },
          { id: 'es-food', label: 'Еда с баффом Nourishment/Comfort', qty: '24 шт' },
          { id: 'es-bag', label: 'Пустой рюкзак или запасной слот под звёздный лут', qty: '1 шт' },
        ],
      },
    ],
  },
  {
    id: 'kit-paradise',
    title: 'Paradise Lost и The Afterdark',
    group: 'Измерения',
    difficulty: 'Средний',
    estimatedPrep: '10 мин',
    summary:
      'Небесные парящие острова Paradise Lost и тёмное измерение ресурсов Afterdark — что взять, чтобы не упасть и не потеряться.',
    relatedChapterId: 'ch-realms',
    relatedQuestId: 'q-rlm-paradise',
    sections: [
      {
        title: 'Передвижение и безопасность',
        items: [
          { id: 'pl-hook', label: 'Toffy’s Hook или элитры с фейерверками', qty: '1 шт', critical: true },
          { id: 'pl-slowfall', label: 'Зелья Slow Falling (если сорвётесь с острова)', qty: '2 шт' },
          { id: 'pl-blocks', label: 'Дешёвые строительные блоки для мостов', qty: '3 стака' },
        ],
      },
      {
        title: 'Шахта и свет (Afterdark)',
        items: [
          { id: 'pl-night', label: 'Ночное зрение + много факелов', qty: '3 шт + 2 стака', critical: true },
          { id: 'pl-pick', label: 'Кирка / молот с Fortune III и Mending', qty: '1 шт' },
          { id: 'pl-waystone', label: 'Waystone на точку фарма руд', qty: '1 шт' },
        ],
      },
    ],
  },
  {
    id: 'kit-moon',
    title: 'Луна (Ad Astra · Tier 1)',
    group: 'Планеты Ad Astra',
    difficulty: 'Продвинутый',
    estimatedPrep: '20 мин',
    summary:
      'Главный чек-лист первого полёта в космос: скафандр, кислород, топливо туда и ОБРАТНО, плюс площадка для возврата.',
    warning:
      'Самая частая ошибка новичков — забыть топливо и Launch Pad для возврата! Без них вы застрянете на Луне.',
    relatedChapterId: 'ch-space',
    relatedQuestId: 'q-sp-moon',
    sections: [
      {
        title: 'Полёт и возврат (критично)',
        items: [
          { id: 'mn-rocket', label: 'Ракета Tier 1', qty: '1 шт', critical: true },
          { id: 'mn-pad', label: 'Launch Pad (на Землю + запасной, если потеряете)', qty: '1 шт', critical: true },
          { id: 'mn-fuel', label: 'Вёдра с Fuel (3 для взлёта + 3 строго на обратный путь)', qty: '6 вёдер', critical: true },
        ],
      },
      {
        title: 'Кислород и скафандр',
        items: [
          { id: 'mn-suit', label: 'Space Suit (полный сет, предварительно заправленный!)', qty: 'сет', critical: true },
          { id: 'mn-o2tank', label: 'Запасные Oxygen Tanks (или портативный загрузчик + вода)', qty: '2 шт' },
          { id: 'mn-dist', label: 'Oxygen Distributor + вода + генератор (если строите базу)', qty: 'комплект' },
        ],
      },
      {
        title: 'Добыча Desh и связь с домом',
        items: [
          { id: 'mn-waystone', label: 'Waystone (мгновенно свяжет лунную базу с Землёй!)', qty: '1 шт', critical: true },
          { id: 'mn-hammer', label: 'Кирка / молот с Fortune (нужно много Desh Ore)', qty: '1 шт' },
          { id: 'mn-food', label: 'Еда в рюкзаке (еда тратится, пока летаете и копаете)', qty: '32 шт' },
          { id: 'mn-light', label: 'Факелы или блоки для отметки данжей Lunarian', qty: '1 стак' },
        ],
      },
    ],
  },
  {
    id: 'kit-mars',
    title: 'Марс (Ad Astra · Tier 2)',
    group: 'Планеты Ad Astra',
    difficulty: 'Продвинутый',
    estimatedPrep: '20 мин',
    summary:
      'Экспедиция за Ostrum Ore и марсианскими храмами: нужна ракета Tier 2 из Desh и полный запас кислорода.',
    relatedChapterId: 'ch-space',
    relatedQuestId: 'q-sp-planets',
    sections: [
      {
        title: 'Корабль и логистика',
        items: [
          { id: 'mr-rocket', label: 'Ракета Tier 2 (крафт из Desh)', qty: '1 шт', critical: true },
          { id: 'mr-fuel', label: 'Fuel (3 на старт + 3 на возврат или Waystone)', qty: '6 вёдер', critical: true },
          { id: 'mr-waystone', label: 'Waystone (ставить сразу после посадки!)', qty: '1 шт', critical: true },
        ],
      },
      {
        title: 'Выживание и добыча Ostrum',
        items: [
          { id: 'mr-suit', label: 'Заправленный Space Suit + запасные баллоны O₂', qty: 'сет + 2' },
          { id: 'mr-hammer', label: 'Молот с Fortune III (для залежей Ostrum Ore)', qty: '1 шт' },
          { id: 'mr-rover', label: 'Опционально: Rover из Desh (быстро ездить по пустыне)', qty: '1 шт' },
        ],
      },
    ],
  },
  {
    id: 'kit-outer-planets',
    title: 'Венера, Меркурий и Глацио (Tier 3–4)',
    group: 'Планеты Ad Astra',
    difficulty: 'Эндгейм',
    estimatedPrep: '25 мин',
    summary:
      'Финальный космический набор: термозащита от Меркурия и кислотных дождей Венеры, плюс подготовка колонии на Glacio.',
    warning:
      'Обычный Space Suit сгорит на Меркурии и разъестся на Венере! Берите строго Netherite Space Suit или Jet Suit.',
    relatedChapterId: 'ch-space',
    relatedQuestId: 'q-sp-finale',
    sections: [
      {
        title: 'Строгая термозащита',
        items: [
          { id: 'op-suit', label: 'Netherite Space Suit или Jet Suit (обязательно с O₂!)', qty: 'сет', critical: true },
          { id: 'op-fireres', label: 'Зелья огнестойкости (подстраховка на Меркурии)', qty: '3 шт' },
          { id: 'op-energy', label: 'Зарядная батарея Powah / AE2 (для Jet Suit)', qty: '1 шт' },
        ],
      },
      {
        title: 'Ракеты и финал на Glacio',
        items: [
          { id: 'op-rocket3', label: 'Ракета Tier 3 (Ostrum) — для Венеры и Меркурия за Calorite', qty: '1 шт', critical: true },
          { id: 'op-rocket4', label: 'Ракета Tier 4 (Calorite) — для полёта на Glacio', qty: '1 шт', critical: true },
          { id: 'op-cryo', label: 'Cryo Fuel (эффективнее обычного топлива для дальних рейсов)', qty: '6 вёдер' },
          { id: 'op-base', label: 'Waystone + Wireless Terminal AE2 + сундук базы', qty: 'комплект' },
        ],
      },
    ],
  },
  {
    id: 'kit-raids',
    title: 'Штурм рейдов, аванпостов и When Dungeons Arise',
    group: 'Боссы',
    difficulty: 'Средний',
    estimatedPrep: '12 мин',
    summary:
      'Комплект для зачистки гигантских крепостей, воздушных кораблей и усиленных волн разбойников Illager Invasion и It Takes a Pillage.',
    warning:
      'В крупных данжах спавнеры стоят очень плотно — сначала ломайте или засвечивайте их, потом собирайте сундуки.',
    relatedChapterId: 'ch-explore',
    relatedQuestId: 'q-exp-raids',
    sections: [
      {
        title: 'Оружие и выживание',
        items: [
          { id: 'rd-shield', label: 'Щит (блокирует залпы арбалетов и снаряды магов)', qty: '1 шт', critical: true },
          { id: 'rd-bow', label: 'Лук Simply Bows / Too Many Bows для снятия башенных стрелков', qty: '1 шт', critical: true },
          { id: 'rd-milk', label: 'Ведро молока / противоядие (от зелий алхимиков)', qty: '2 шт' },
          { id: 'rd-totem', label: 'Тотем бессмертия или золотые яблоки', qty: '4+ шт' },
        ],
      },
      {
        title: 'Зачистка и вынос лута',
        items: [
          { id: 'rd-torches', label: 'Факелы (быстро глушить спавнеры в замках)', qty: '3 стака', critical: true },
          { id: 'rd-backpack', label: 'Traveler’s Backpack (с запасом места под реликвии)', qty: '1 шт' },
          { id: 'rd-food', label: 'Еда Farmer’s Delight с эффектом Comfort', qty: '24 шт' },
          { id: 'rd-blocks', label: 'Блоки и крюк Toffy’s Hooks для штурма этажей', qty: '2 стака' },
        ],
      },
    ],
  },
  {
    id: 'kit-nether-fortress',
    title: 'Незер, Бастионы и BetterNether',
    group: 'Измерения',
    difficulty: 'Средний',
    estimatedPrep: '12 мин',
    summary:
      'Сборы для долгой разведки переработанных крепостей YUNG’s, пиглинских бастионов и биомов BetterNether без потери лута в лаве.',
    warning:
      'Наденьте хотя бы одну золотую вещь до входа в бастион — и заранее поставьте защищённый Waystone у портала!',
    relatedChapterId: 'ch-explore',
    relatedQuestId: 'q-exp-nether',
    sections: [
      {
        title: 'Защита от огня и пиглинов',
        items: [
          { id: 'nf-gold', label: 'Золотой шлем или ботинки (чтобы пиглины не агрились)', qty: '1 шт', critical: true },
          { id: 'nf-fireres', label: 'Зелья огнестойкости (8 мин — маст-хэв в бастионе)', qty: '4 шт', critical: true },
          { id: 'nf-shield', label: 'Щит (отражает шары гастов и залпы пиглинов)', qty: '1 шт' },
          { id: 'nf-lava-tank', label: 'Бак воды или огнестойкие блоки (обсидиан/булыжник)', qty: '2 стака' },
        ],
      },
      {
        title: 'Навигация и добыча',
        items: [
          { id: 'nf-waystone', label: 'Waystone + булыжник для будки от гастов', qty: '1 шт', critical: true },
          { id: 'nf-pick', label: 'Кирка / молот с Fortune для Cincinnasite и Nether Ruby', qty: '1 шт' },
          { id: 'nf-food', label: 'Сытная еда + вино Vinery на регенерацию', qty: '24 шт' },
        ],
      },
    ],
  },
  {
    id: 'kit-ocean-aquatic',
    title: 'Глубоководная экспедиция (Hybrid Aquatic и Tide)',
    group: 'Измерения',
    difficulty: 'Новичок',
    estimatedPrep: '10 мин',
    summary:
      'Подготовка к охоте за морскими трофеями, подводным руинам, жемчугу и редкой глубоководной рыбе.',
    relatedChapterId: 'ch-cozy',
    relatedQuestId: 'q-cozy-aquatic',
    sections: [
      {
        title: 'Дыхание и видимость под водой',
        items: [
          { id: 'oa-resp', label: 'Шлем с Respiration III и Aqua Affinity (или зелья дыхания)', qty: '3+ шт', critical: true },
          { id: 'oa-night', label: 'Зелья ночного зрения (глубоко под водой темно)', qty: '2 шт' },
          { id: 'oa-strider', label: 'Ботинки с Depth Strider для ухода от акул', qty: '1 пара' },
        ],
      },
      {
        title: 'Снасти и защита',
        items: [
          { id: 'oa-rod', label: 'Улучшенная удочка Tide + крючки/наживка', qty: '1 комплект', critical: true },
          { id: 'oa-journal', label: 'Fishing Journal (отслеживать пойманные виды)', qty: '1 шт' },
          { id: 'oa-weapon', label: 'Оружие ближнего боя или трезубец от хищников', qty: '1 шт' },
        ],
      },
    ],
  },
];

export const WIKI_ARTICLES: WikiArticle[] = [
  {
    id: 'wiki-ae2',
    title: 'AE2: каналы, прессы и автокрафт',
    mod: 'Applied Energistics 2 (Fabricated)',
    category: 'Техно и AE2',
    summary:
      'Как устроена ME-сеть без зависаний и перегрузки каналов, где взять все 4 пресса и как собрать рабочую комнату автокрафта.',
    keyTakeaway:
      'Одна сторона ME Controller отдаёт ровно 32 канала. Обычные кабели несут до 8 каналов, плотные (Dense) — до 32.',
    relatedChapterId: 'ch-tech',
    relatedQuestId: 'q-tech-ae2-auto',
    blocks: [
      {
        type: 'formula',
        title: 'Базовая цепочка входа в AE2',
        chain: ['Meteorite Compass', '4 Press из метеорита', 'Inscriber', 'Processors', 'ME Controller + Drive + Crafting Terminal'],
      },
      {
        type: 'table',
        title: 'Типы кабелей и лимиты каналов',
        headers: ['Кабель / блок', 'Лимит каналов', 'Когда использовать'],
        rows: [
          ['Glass / Covered / Smart Cable', '8 каналов', 'Подключение терминалов, шин и маленьких веток'],
          ['Dense Covered / Dense Smart Cable', '32 канала', 'Магистрали напрямую от каждой стороны ME Controller'],
          ['P2P Tunnel (ME)', '32 через 1 канал', 'Когда база выросла и нужно гнать магистрали по всему дому'],
          ['ME Wireless Terminal', '1 канал на точку доступа', 'Доступ к складу со всей базы (и через квантовый мост — с планет!)'],
        ],
      },
      {
        type: 'steps',
        title: 'Мини-схема автокрафта (100% рабочая)',
        items: [
          'Поставьте Crafting CPU: минимум 1× Crafting Storage (1k–64k) + 1× Crafting Co-Processing Unit.',
          'Соберите шахматку из Pattern Provider и Molecular Assembler (каждый провайдер соседствует сразу с 2–6 ассемблерами).',
          'В Pattern Encoding Terminal запишите шаблоны крафта (режимы Crafting и Processing для печек/измельчителей).',
          'Для Inscriber/печек кладите шаблон в Pattern Provider, направленный прямо на машину, и забирайте готовое через Import Bus.',
        ],
      },
      {
        type: 'warning',
        title: 'Почему сеть «погасла» или устройства пишут Missing Channel',
        text: 'Вы повесили больше 8 устройств (шин, терминалов, драйвов, провайдеров) на один обычный кабель — либо соединили 2 контроллера так, что получилась замкнутая петля. Всегда ставьте Smart Cable: он прямо на гранях показывает цветные полоски занятых каналов!',
      },
    ],
  },
  {
    id: 'wiki-power',
    title: 'Powah и Tech Reborn: энергия и реакторы',
    mod: 'Powah · Tech Reborn',
    category: 'Техно и AE2',
    summary:
      'В сборке два крупных техно-мода. Разбираем тиры генерации, как кормить ME-сеть и зачем нужен Industrial Grinder.',
    keyTakeaway:
      'Лучший «поставил и забыл» источник энергии на середину игры — Thermo Generator из Powah над блоком лавы/магмы (или Blazing Crystal) с подачей воды.',
    relatedChapterId: 'ch-tech',
    relatedQuestId: 'q-tech-powah',
    blocks: [
      {
        type: 'table',
        title: 'Лестница тиров Powah',
        headers: ['Тир', 'Главный материал', 'Оптимальное применение'],
        rows: [
          ['Starter / Basic', 'Dielectric Paste + железо', 'Первые 2–3 механизма и зарядка рюкзака/AE2'],
          ['Hardened / Blazing', 'Золото / Blaze Crystal', 'Thermo Generator над лавой — хватает на всю базу с ME-сетью'],
          ['Niotic / Spirited', 'Алмаз / Изумруд', 'Комната автокрафта AE2, Energy Cells и беспроводной заряд'],
          ['Nitro', 'Nether Star + лёд', 'Эндгейм: квантовый мост AE2, быстрые реакторы и Jet Suit'],
        ],
      },
      {
        type: 'steps',
        title: 'Безопасный запуск реактора Powah (Uraninite)',
        items: [
          'Возьмите 36 блоков Reactor нужного тира — при клике по земле он построится сам (3×4×3).',
          'Всегда подавайте ВЕЧНУЮ воду (sink / помпа) и охлаждение Dry Ice или Snow Block — перегрев съест всё топливо.',
          'Добавьте Redstone и Coal внутрь для стабильного буста КПД.',
          'Подключите Ender Cell + Ender Gate для беспроводной раздачи энергии по базе без километров проводов.',
        ],
      },
      {
        type: 'tip',
        title: 'Зачем совмещать с Tech Reborn',
        text: 'Industrial Grinder из Tech Reborn даёт удвоенный/дополнительный выход редких руд и пыли, а Implosion Compressor нужен для пластин и сплавов высокого уровня. Вы можете отдавать энергию через Energy Adapter / универсальные провода.',
      },
    ],
  },
  {
    id: 'wiki-adastra',
    title: 'Ad Astra + Giselle Addon: космос и кислород',
    mod: 'Ad Astra · Ad Astra: Giselle Addon',
    category: 'Космос и полёты',
    summary:
      'Полная шпаргалка по ракетам T1–T4, топливу, скафандрам, кислородным куполам и бонусам аддона Giselle.',
    keyTakeaway:
      'На Венере и Меркурии нужен строго Netherite Space Suit (или Jet Suit). На Глацио кислород есть прямо в атмосфере!',
    relatedChapterId: 'ch-space',
    relatedQuestId: 'q-sp-planets',
    blocks: [
      {
        type: 'table',
        title: 'Сводная таблица всех 5 планет',
        headers: ['Планета', 'Ракета', 'Кислород / среда', 'Ключевая руда'],
        rows: [
          ['Луна (Moon)', 'Tier 1', 'Вакуум (нужен скафандр)', 'Desh Ore'],
          ['Марс (Mars)', 'Tier 2', 'Нет воздуха · холод', 'Ostrum Ore'],
          ['Венера (Venus)', 'Tier 3', 'Кислотный дождь · жара', 'Calorite Ore'],
          ['Меркурий (Mercury)', 'Tier 3', 'Экстремальная жара', 'Железо / ресурсы'],
          ['Глацио (Glacio)', 'Tier 4', 'ЕСТЬ кислород!', 'Ice Shard + все руды'],
        ],
      },
      {
        type: 'formula',
        title: 'Производство топлива (Fuel и Cryo Fuel)',
        chain: ['Oil (нефть из мира)', 'Fuel Refinery', 'Fuel (T1–T3 ракеты)', 'Cryo Freezer + Ice Shard', 'Cryo Fuel (эндгейм)'],
      },
      {
        type: 'warning',
        title: 'Как работает кислород на базе (Oxygen Distributor)',
        text: 'Комната считается герметичной только если закрыта целиком (пол, стены, потолок, двери). Если после запуска Distributor воздух утекает — проверьте углы, полублоки и листву, а также подключите подачу воды и электричества.',
      },
      {
        type: 'tip',
        title: 'Зачем стоит Ad Astra: Giselle Addon',
        text: 'Аддон добавляет удобные зачарования для скафандров (например, автоматическую герметизацию и защиту от гравитации), дополнительные топливные машины и совместимость со сборками с модами на рюкзаки.',
      },
    ],
  },
  {
    id: 'wiki-twilight',
    title: 'Twilight Forest: строгий порядок 1→8',
    mod: 'Twilight Forest',
    category: 'Измерения и боссы',
    summary:
      'Если биом засыпает вас кислотным дождём, тьмой или ледяным уроном — значит не убит обязательный предыдущий босс.',
    keyTakeaway:
      'Ориентируйтесь на иконки в Magic Map и ачивки (Advancements → Twilight Forest): каждый пройденный босс автоматически снимает барьер следующей зоны.',
    relatedChapterId: 'ch-realms',
    relatedQuestId: 'q-rlm-twilight',
    blocks: [
      {
        type: 'table',
        title: 'Замки биомов и чем они снимаются',
        headers: ['Порядок', 'Босс', 'Что открывает дальше'],
        rows: [
          ['1', 'Naga', 'Башня Лича (Lich Tower)'],
          ['2', 'Twilight Lich', 'Снимает голод/слепоту в болотах, тёмном лесу и снегах'],
          ['3', 'Minoshroom (Labyrinth)', 'СЪЕСТЬ Meef Stroganoff → снимает барьер Fire Swamp (Hydra)'],
          ['4', 'Hydra', 'Огненная кровь для Fiery-снаряжения'],
          ['5', 'Knight Phantom', 'Нужно положить любой трофей на пьедестал → открывает Ur-Ghast'],
          ['6', 'Ur-Ghast', 'Финальные трофеи и прогресс тёмного леса'],
          ['7', 'Alpha Yeti', 'Снимает мороз на леднике → открывает Aurora Palace'],
          ['8', 'Snow Queen', 'Финал активной цепочки боссов Twilight Forest'],
        ],
      },
      {
        type: 'warning',
        title: 'Отражение снарядов Лича и Knight Phantom',
        text: 'У Twilight Lich отбивайте мечом только сине-белые Жемчужины Края (не огненные шары!) — они разбивают его вращающиеся щиты. А в крепости Knight Phantom на входной пьедестал подходит любой трофей босса (например, голова Наги).',
      },
    ],
  },
  {
    id: 'wiki-combat',
    title: 'Better Combat, Tiered More и аффиксы',
    mod: 'Better Combat · Tiered More · Kev’s TieredZ',
    category: 'Боёвка и магия',
    summary:
      'Почему у мечей разные серии ударов, как перековывать редкость предметов и какие статы искать на броне и оружии.',
    keyTakeaway:
      'В Reforging Station можно бесконечно перековывать редкость любого оружия и брони (вплоть до Mythic/Legendary) за нужный слиток.',
    relatedChapterId: 'ch-rpg',
    relatedQuestId: 'q-rpg-tiered',
    blocks: [
      {
        type: 'steps',
        title: 'Как выжать максимум урона из сборки',
        items: [
          'Возьмите оружие под свой стиль из Simply Swords / Soulslike — у алебард широкий замах, у парных клинков быстрые серии (зажмите ЛКМ).',
          'Откройте Reforging Station (Tiered More / TieredZ) и перековывайте броню на +HP / +Armor и оружие на +Attack Damage / +Crit Chance.',
          'Проверьте слот аксессуаров (Accessories): амулеты из Artifacts часто дают больший прирост, чем +2 к урону меча.',
          'Поддерживайте еду с баффами Farmer’s Delight и Vinery — они стакаются с зельями и чарами.',
        ],
      },
      {
        type: 'table',
        title: 'Ориентир по приоритету аффиксов',
        headers: ['Тип предмета', 'Лучшие статы', 'Чего избегать'],
        rows: [
          ['Оружие ближнего боя', 'Attack Damage %, Crit Chance, Attack Speed', 'Минусовая скорость атаки на медленном молоте'],
          ['Броня', 'Max Health, Armor Toughness, Knockback Resist', 'Дебафф на скорость бега в битвах с боссами'],
          ['Луки / магические посохи', 'Projectile Damage, Spell Power, Cooldown', 'Редкий модификатор без урона'],
        ],
      },
    ],
  },
  {
    id: 'wiki-spells',
    title: 'Spell Engine: книги заклинаний и руны',
    mod: 'Spell Engine · Spell Power · Runes',
    category: 'Боёвка и магия',
    summary:
      'Быстрое объяснение, почему купленная книга сама не стреляет, как её привязать к посоху и откуда берутся руны.',
    keyTakeaway:
      'Посох (Staff/Wand) сам по себе пуст — заклинания привязываются к нему через Spell Binding Table и расходуют руны из инвентаря/сумки.',
    relatedChapterId: 'ch-rpg',
    relatedQuestId: 'q-rpg-spell',
    blocks: [
      {
        type: 'formula',
        title: 'Как начать кастовать заклинания',
        chain: ['Spell Binding Table', 'Книга заклинаний + Посох + Лазурит', 'Руны в инвентаре', 'Клавиша каста (проверить в Controlling)'],
      },
      {
        type: 'warning',
        title: 'Почему клавиша магии молчит',
        text: 'В сборке ~194 мода: бинды Spell Engine часто конфликтуют с Do a Barrel Roll, Traveler’s Backpack или Waystones. Откройте Настройки → Управление → фильтр «Конфликты» (Controlling) и разведите клавиши каста на удобные R / F / G / кнопки мыши.',
      },
      {
        type: 'tip',
        title: 'Где брать дешёвые руны',
        text: 'Руны крафтятся на Rune Crafting Altar из базовых материалов и камня. Всегда носите рунный мешок (Rune Pouch) — заклинания автоматически берут руны прямо из него.',
      },
    ],
  },
  {
    id: 'wiki-endrem',
    title: 'End Remastered: быстрый маршрут к 12 глазам',
    mod: 'End Remastered · True Ending',
    category: 'Измерения и боссы',
    summary:
      'В моде 16 видов глаз, но для входа в Энд достаточно любых 12 разных. Вот самый быстрый и безопасный набор.',
    keyTakeaway:
      'Не тратьте часы на поиск редкого особняка, если легче скрафтить Witch Eye, Exotic Eye и купить Evil Eye у священника!',
    relatedChapterId: 'ch-explore',
    relatedQuestId: 'q-exp-endrem',
    blocks: [
      {
        type: 'steps',
        title: 'Самые простые 12 глаз для первого прохождения',
        items: [
          'Black Eye — любой затонувший корабль у берега.',
          'Cold Eye — подвал иглу (под ковром!).',
          'Corrupted Eye — верхний этаж аванпоста разбойников.',
          'Old Eye — пустынная пирамида (сломайте плиту с TNT).',
          'Rogue Eye — храм в джунглях.',
          'Lost Eye — вагонетки с сундуками в шахте.',
          'Nether Eye — сундук адской крепости.',
          'Cursed Eye — бастион пиглинов (наденьте золотой шлем/ботинки!).',
          'Evil Eye — купить у жителя-священника уровня Master.',
          'Wither Eye — 100% дроп с побеждённого Иссушителя.',
          'Witch Eye — крафт из Witch Pupil (падает с ведьмы) + Ender Eye.',
          'Exotic Eye — крафт из раковины наутилуса, губки и призмарина (или Cryptic Eye на столе зачарования).',
        ],
      },
      {
        type: 'tip',
        title: 'Отмечайте найденные глаза во вкладке «Боссы, глаза и миры»',
        text: 'Так вы никогда не перепутаете дубликаты и сразу увидите, каких именно глаз не хватает до 12/12.',
      },
    ],
  },
  {
    id: 'wiki-flight',
    title: 'Do a Barrel Roll и Toffy’s Hooks: полёты',
    mod: 'Do a Barrel Roll · Toffy’s Hooks',
    category: 'Космос и полёты',
    summary:
      'Как сделать реалистичную физику элитр удобной (а не тошнотворной!) и как комбинировать крюк с прыжками.',
    keyTakeaway:
      'Если новое управление элитрами кажется непривычным — в настройках Do a Barrel Roll можно одним щелчком вернуть классический режим или сменить чувствительность крена.',
    relatedChapterId: 'ch-space',
    relatedQuestId: 'q-sp-flight',
    blocks: [
      {
        type: 'steps',
        title: 'Удобная настройка на первые 5 минут',
        items: [
          'Откройте Mod Menu → Do a Barrel Roll → Configure.',
          'Включите/выключите переключение режима клавишей (Toggle), чтобы быстро чередовать обычный и свободный полёт.',
          'Настройте чувствительность осей Pitch / Roll под свою мышь — на старте лучше понизить её до 0.5–0.7.',
          'Комбинируйте Toffy’s Hooks с элитрами: крюк мгновенно даёт импульс вверх без траты фейерверков!',
        ],
      },
      {
        type: 'tip',
        title: 'Трюк в Twilight Forest и Paradise Lost',
        text: 'Крюк Toffy’s Hooks отлично спасает от падения с парящих островов Paradise Lost и позволяет легко забираться на ледяной замок Snow Queen.',
      },
    ],
  },
  {
    id: 'wiki-comfort',
    title: 'YAGM, рюкзак и Accessories: сохранность лута',
    mod: 'Yet Another Grave Mod · Traveler’s Backpack · Accessories',
    category: 'База и комфорт',
    summary:
      'Как не потерять вещи после смерти, как работает перенос экипировки с могилы и как открыть дополнительные слоты аксессуаров.',
    keyTakeaway:
      'Если вы играете с Lost Relics, удалите файл accessories_compat_layer из mods — иначе возникает краш при проверке слотов на сущностях Tide.',
    relatedChapterId: 'ch-start',
    relatedQuestId: 'q-start-backpack',
    blocks: [
      {
        type: 'steps',
        title: 'Правила выживания вашего инвентаря',
        items: [
          'При смерти YAGM создаёт защищённую могилу с координатами прямо в чате и на карте JourneyMap.',
          'Чтобы забрать весь лут разом, нажмите ПКМ (или присядьте) по могиле — предметы и броня вернутся по своим слотам.',
          'Улучшайте Traveler’s Backpack тирами (Iron → Gold → Diamond → Netherite): растут и слоты хранения, и объём баков под лаву/воду/опыт.',
          'Для удобства назначьте отдельную клавишу открытия рюкзака (обычно B) и проверьте отсутствие конфликта с картой.',
        ],
      },
      {
        type: 'command',
        title: 'Если нужно проверить производительность после долгих полётов',
        command: '/spark tps',
        description: 'Показывает текущий TPS сервера/одиночки и помогает сразу увидеть, не перегружает ли генерация новых чанков игру.',
      },
    ],
  },
  {
    id: 'wiki-metals',
    title: 'Металлы и сплавы: Mythic Metals и Alloy Forgery',
    mod: 'Mythic Metals · Mythic Upgrades · Alloy Forgery',
    category: 'Боёвка и магия',
    summary:
      'Быстрая шпаргалка по тирам кузницы Alloy Forge, лучшим рудам из шахт и пассивным бонусам брони.',
    keyTakeaway:
      'Высшие сплавы (Celestium, Metallurgium, Star Platinum) выплавляются только в кузнице Alloy Forge 2–3 тира, а не в обычной печке.',
    relatedChapterId: 'ch-rpg',
    relatedQuestId: 'q-rpg-alloys',
    blocks: [
      {
        type: 'table',
        title: 'Ступени кузницы Alloy Forge',
        headers: ['Тир', 'Материал корпуса', 'Что даёт'],
        rows: [
          ['Tier 1', 'Кирпичи (Bricks)', 'Удвоение базовых руд, бронза и сталь'],
          ['Tier 2', 'Глубинный сланец / призмарин', 'Продвинутые сплавы и экономия топлива'],
          ['Tier 3', 'Чёрный камень / эндстоун', 'Эндгейм-сплавы Mythic Metals (Metallurgium, Celestium)'],
        ],
      },
      {
        type: 'steps',
        title: 'Рекомендуемый путь по броне',
        items: [
          'На старте собирайте Aquite, Bronze или Silver — они встречаются неглубоко и лучше железа.',
          'К середине игры выходите на Mithril, Adamantite, Orichalcum или Carmot (бонусные сердца HP).',
          'Перед драконом и Ad Astra улучшите сет через кузнечные шаблоны Mythic Upgrades или DragonLoot.',
          'Если рецепты нескольких рудных модов совпали — переключайте нужный результат стрелкой Polymorph.',
        ],
      },
    ],
  },
  {
    id: 'wiki-enchanting',
    title: 'Чары без рандома: Enchanting Infuser и Universal Enchants',
    mod: 'Enchanting Infuser · Universal Enchants · AttributeFix',
    category: 'База и комфорт',
    summary:
      'Как точно собирать нужные зачарования за опыт, снимать проклятия и почему статы оружия больше не упираются в ванильный потолок.',
    keyTakeaway:
      'Advanced Enchanting Infuser позволяет вручную выбирать даже сокровищные чары (Mending) и снимать лишние зачарования прямо со снаряжения.',
    relatedChapterId: 'ch-start',
    relatedQuestId: 'q-start-enchanting',
    blocks: [
      {
        type: 'formula',
        title: 'Апгрейд зачарования на базе',
        chain: ['15 книжных полок', 'Enchanting Infuser', 'Снятие мусорных чар', 'Advanced Infuser (Mending / Frost Walker)'],
      },
      {
        type: 'steps',
        title: 'Что меняют Universal Enchants и AttributeFix',
        items: [
          'Universal Enchants снимает искусственные запреты: легче совмещать типы защиты, Infinity + Mending и чаровать нестандартное оружие.',
          'AttributeFix убирает жёсткий ванильный лимит характеристик, чтобы броня Mythic Metals, реликвии и аффиксы Tiered More честно суммировались.',
          'Enchantment Descriptions показывает краткое описание каждого чара прямо при наведении на книгу.',
        ],
      },
    ],
  },
  {
    id: 'wiki-raids-mobs',
    title: 'Опасные мобы: Overhaul-серия и усиленные рейды',
    mod: 'Creeper/Spider/Golem Overhaul · Illager Invasion · Takes a Pillage',
    category: 'Измерения и боссы',
    summary:
      'Разбор новых повадок привычных врагов, чтобы не попадать в засады в пещерах, джунглях и во время защиты деревни.',
    keyTakeaway:
      'В рейдах Illager Invasion сначала выбивайте магов и алхимиков на дистанции из лука — они лечат и усиливают остальную волну.',
    relatedChapterId: 'ch-realms',
    relatedQuestId: 'q-rlm-golems',
    blocks: [
      {
        type: 'table',
        title: 'Как противодействовать новым мобам',
        headers: ['Мод', 'Главная угроза', 'Контрмера'],
        rows: [
          ['Creeper Overhaul', 'Быстрые биомные варианты и особые эффекты взрыва', 'Щит, дистанция и хорошее освещение'],
          ['Spider Overhaul', 'Усиленные засады в тесных пещерах и лесах', 'Не лезть в узкие проходы без меча с широким взмахом'],
          ['Illager Invasion', 'Алхимики, архимаги, ловушки и усиленные волны', 'Фокус магов из лука, молоко от яда'],
          ['Golem Overhaul', 'Наоборот, ваш союзник!', 'Ставьте големов на периметре деревни и ферм'],
        ],
      },
      {
        type: 'tip',
        title: 'Безопасный фарм рейдов',
        text: 'Никогда не запускайте Bad Omen в своей главной деревне с библиотекарями Better Village — лучше отведите рейд к отдельной укреплённой заставе.',
      },
    ],
  },
  {
    id: 'wiki-cc-tweaked',
    title: 'Компьютеры CC: Tweaked: первые скрипты для базы',
    mod: 'CC: Tweaked · PeripheralWorks · Tom’s Peripherals',
    category: 'Техно и AE2',
    summary:
      'Стартовая шпаргалка по Lua-терминалам, мониторам энергии и черепашкам-шахтёрам для автоматизации базы.',
    keyTakeaway:
      'Чтобы черепашка (Mining Turtle) начала двигаться и копать, её обязательно нужно заправить топливом командой refuel all.',
    relatedChapterId: 'ch-tech',
    relatedQuestId: 'q-tech-cc',
    blocks: [
      {
        type: 'steps',
        title: 'Быстрый старт за 5 минут',
        items: [
          'Поставьте Computer или Advanced Computer рядом с монитором (Monitor 3×2 или 4×3 блока).',
          'Соедините компьютер с энергоячейкой Powah или ME-сетью через Wired Modem и кабель.',
          'Проверьте точное имя подключённого блока командой `peripherals` прямо в консоли компьютера.',
          'Назовите скрипт `startup.lua` — тогда табло или автоматика будут запускаться сами при прогрузке чанка.',
        ],
      },
      {
        type: 'command',
        title: 'Базовая команда в консоли черепашки',
        command: 'refuel all',
        description: 'Сжигает уголь или лавовые вёдра из инвентаря черепашки и пополняет её запас ходов.',
      },
    ],
  },
];
