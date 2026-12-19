import type { Chapter } from '../types/quest';

export const EARLY_CHAPTERS: Chapter[] = [
  {
    id: 'ch-start',
    number: '01',
    title: 'Старт, выживание и база',
    shortTitle: 'Старт и база',
    subtitle: 'Первые 2 часа, комфорт, карта, зачарование и торговля',
    description:
      'В сборке почти 200 модов, поэтому старт решает всё. Эта глава научит пользоваться ускоренной рубкой, рюкзаками, телепортами, надгробиями и продвинутым столом зачарования, чтобы не терять лут и время с первых минут.',
    stage: 'Этап 1 · Первые дни',
    banner: '/src/assets/images/hero_codex_banner_1797679054992.jpg',
    mainMods: [
      'FallingTree',
      'Waystones',
      "Traveler's Backpack",
      'YAGM',
      'JourneyMap',
      'Just Hammers',
      'Enchanting Infuser',
      'Universal Enchants',
      'Inventory Profiles Next',
      'Villager Trading Plus',
    ],
    quests: [
      {
        id: 'q-start-setup',
        chapterId: 'ch-start',
        title: 'Первые настройки, клавиши и карта JourneyMap',
        mod: 'JourneyMap · Controlling · Mod Menu',
        difficulty: 'Новичок',
        category: 'Основы',
        summary:
          'Сразу проверьте конфликты клавиш и настройте миникарту, иначе половина способностей модов не сработает.',
        whyItMatters:
          'У вас стоят Better Combat, Spell Engine, Do a Barrel Roll, Traveler\'s Backpack, Waystones и Zoomify — многие клавиши по умолчанию пересекаются.',
        steps: [
          { id: 's-start-1', label: 'Откройте Настройки → Управление и нажмите фильтр конфликтов (Controlling)' },
          { id: 's-start-2', label: 'Разведите клавиши карты (J), рюкзака (B), зума (C/Z) и заклинаний (R/G/X)' },
          { id: 's-start-3', label: 'Включите миникарту JourneyMap и поставьте первую путевую точку у спавна' },
          { id: 's-start-4', label: 'Откройте Mod Menu, чтобы проверить настройки Ambient/UI-модов (SmoothScroll, Sound Physics)' },
        ],
        keyItems: ['Карта JourneyMap (клавиша J)', 'Меню путевых точек (B / N)'],
        nuances: [
          'JourneyMap автоматически ставит точку смерти — её видно прямо в мире лучом, даже если вы играете без координат.',
          'Если играете с модом Zoomify, не назначайте ему ту же клавишу, что и у рюкзака или заклинаний.',
          'При открытии REI/EMI проверьте, что панель рецептов не перекрывает кнопки сортировки Inventory Profiles Next.',
        ],
        tip: 'Полезные команды сборки: /spark profiler start для замера лагов и /chunky radius 1500 для предгенерации мира.',
        rewardGoal: 'Чистое управление без конфликтующих биндов и рабочая миникарта.',
      },
      {
        id: 'q-start-tree',
        chapterId: 'ch-start',
        title: 'Быстрая добыча дерева и руд: FallingTree и Just Hammers',
        mod: 'FallingTree · Just Hammers',
        difficulty: 'Новичок',
        category: 'Основы',
        summary:
          'Срубайте целое дерево за одно действие и переходите на молоты 3×3 для быстрого копания шахт.',
        whyItMatters:
          'В сборке десятки новых видов древесины и руд (Tech Reborn, Mythic Metals, Ad Astra, BetterNether/End). Руками копать их слишком долго.',
        steps: [
          { id: 's-tree-1', label: 'Скрафтите любой топор и срубите нижний блок ствола — упадёт всё дерево сразу' },
          { id: 's-tree-2', label: 'Соберите камень, железо и немного золота в первой шахте' },
          { id: 's-tree-3', label: 'Скрафтите каменный, а затем железный молот (Hammer) из Just Hammers для копания 3×3' },
          { id: 's-tree-4', label: 'Попробуйте удержание Shift при рубке, если нужно срубить только 1 блок без сноса постройки' },
        ],
        keyItems: ['Топор', 'Stone / Iron / Diamond Hammer (Just Hammers)'],
        nuances: [
          'FallingTree ломает прочность топора пропорционально числу срубленных блоков: деревянный топор может сломаться на одном большом дубе.',
          'Если хотите добыть один блок бревна в деревянном доме, обязательно зажмите Shift (приседание).',
          'Молоты Just Hammers чинятся на наковальне, а также принимают чары Эффективность, Прочность и Починка.',
        ],
        warning: 'Осторожно рубите гигантские деревья из Oh The Biomes We\'ve Gone и Twilight Forest: топор может мгновенно разлететься.',
        prerequisites: ['q-start-setup'],
      },
      {
        id: 'q-start-backpack',
        chapterId: 'ch-start',
        title: 'Рюкзак Traveler\'s Backpack и безопасная смерть (YAGM)',
        mod: "Traveler's Backpack · YAGM",
        difficulty: 'Новичок',
        category: 'Комфорт',
        summary:
          'Расширьте инвентарь, встроенный верстак и баки для жидкостей, и узнайте, как работают надгробия при смерти.',
        whyItMatters:
          'После первого похода в данж у вас забьётся 36 слотов за 5 минут. Рюкзак и надгробие спасают от потери редких реликвий.',
        steps: [
          { id: 's-bp-1', label: 'Скрафтите обычный кожаный Traveler\'s Backpack (кожа, сундук, шерсть, железо, 2 бака)' },
          { id: 's-bp-2', label: 'Наденьте рюкзак в слот спины Accessories/Trinkets и откройте клавишей B' },
          { id: 's-bp-3', label: 'Улучшите рюкзак по уровням: Copper → Iron → Gold → Diamond → Netherite (через улучшения/тиры)' },
          { id: 's-bp-4', label: 'Проверьте настройки спального мешка внутри рюкзака — он позволяет спать в дороге' },
        ],
        keyItems: ['Traveler\'s Backpack', 'Backpack Tank', 'Надгробие YAGM'],
        nuances: [
          'Traveler\'s Backpack имеет встроенный сетчатый верстак 3×3, два бака для воды/лавы (по 3–6 вёдер) и кнопки сортировки.',
          'Умирать не так страшно: YAGM (Yet Another Gravestone Mod) складывает все вещи в надгробие. Обязательно заберите их с точки смерти.',
          'С установленным мостом Accessories Compatibility Layer рюкзак корректно отображается на спине и не конфликтует с амулетами.',
        ],
        tip: 'Полезно держать в одном баке рюкзака воду — чтобы тушить лаву в шахте и делать обсидиан на месте.',
        prerequisites: ['q-start-tree'],
      },
      {
        id: 'q-start-waystones',
        chapterId: 'ch-start',
        title: 'Сеть телепортов Waystones',
        mod: 'Waystones',
        difficulty: 'Новичок',
        category: 'Комфорт',
        summary:
          'Свяжите базу, деревни, шахты, Ад и входы в измерения в единую сеть мгновенных перемещений.',
        whyItMatters:
          'В сборке огромные биомы и много измерений (Twilight Forest, Eternal Starlight, Deeper and Darker). Без телепортов вы потратите часы на беготню.',
        steps: [
          { id: 's-ws-1', label: 'Найдите первый Waystone в ближайшей деревне (Better Village) или скрафтите Warp Stone' },
          { id: 's-ws-2', label: 'Нажмите ПКМ по камню пути, чтобы активировать и переименовать его («База», «Ферма», «Энд»)' },
          { id: 's-ws-3', label: 'Скрафтите Warp Stone (4 аметиста/эндер-жемчуга и изумруд) для телепорта откуда угодно' },
          { id: 's-ws-4', label: 'Поставьте отдельный Waystone в Аду, Энде и каждом новом измерении' },
        ],
        keyItems: ['Waystone', 'Warp Stone', 'Warp Scroll / Return Scroll', 'Sharestone'],
        nuances: [
          'Обычный телепорт между Waystones требует немного уровней опыта (зависит от расстояния и смены измерения).',
          'Warp Scroll — одноразовый свиток, который телепортирует бесплатно без опыта и не требует перезарядки Warp Stone.',
          'В кооперативе используйте Sharestone одного цвета: они объединяются в общую точку для всех игроков.',
        ],
        prerequisites: ['q-start-setup'],
      },
      {
        id: 'q-start-inventory',
        chapterId: 'ch-start',
        title: 'Порядок в сундуках и сон: Inventory Profiles Next и Seamless Sleep',
        mod: 'Inventory Profiles Next · Seamless Sleep',
        difficulty: 'Новичок',
        category: 'Комфорт',
        summary:
          'Освойте сортировку одной кнопкой, автодобор инструментов и удобный сон без жёстких экранов.',
        whyItMatters:
          'Пока у вас нет ME-сети из AE2, сортировка IPN экономит тонну времени на разборе лута из сундуков.',
        steps: [
          { id: 's-inv-1', label: 'Нажмите кнопку сортировки в инвентаре и сундуке (кнопка R или иконка справа)' },
          { id: 's-inv-2', label: 'Заблокируйте нужные слоты (Alt + клик), чтобы вещи на хотбаре не улетали в сундук' },
          { id: 's-inv-3', label: 'Проверьте автоперезамену сломанного инструмента (работает автоматически при включении в настройках)' },
          { id: 's-inv-4', label: 'Оцените Seamless Sleep при пропуске ночи — экран плавно темнеет без рывков' },
        ],
        keyItems: ['Кнопки сортировки IPN', 'Замочки слотов', 'Кровать'],
        nuances: [
          'В настройках IPN можно включить кнопку «Сложить всё похожее» (move matching items) — одним кликом разгружает рюкзак в склад.',
          'Не забывайте о моде Polymorph: если рецепт двух модов совпал, над результатом в верстаке появится маленькая стрелка переключения.',
        ],
        prerequisites: ['q-start-setup'],
      },
      {
        id: 'q-start-enchanting',
        chapterId: 'ch-start',
        title: 'Точное зачарование: Enchanting Infuser и Universal Enchants',
        mod: 'Enchanting Infuser · Universal Enchants · EnchDesc',
        difficulty: 'Средний',
        category: 'Основы',
        summary:
          'Выбирайте конкретные чары за опыт вместо ванильной лотереи и ставьте редкие чары на нестандартное оружие.',
        whyItMatters:
          'Выпадающее в сборке оружие (Simply Swords, Soulslike Weaponry, Warden Tools, Mythic Metals) хочется чаровать осознанно, без случайного Бича Членистоногих.',
        steps: [
          { id: 's-ench-1', label: 'Расставьте 15 книжных полок вокруг места для стола зачарования' },
          { id: 's-ench-2', label: 'Скрафтите Enchanting Infuser (обсидиан, аметист, плачущий обсидиан, книга, стол зачарования)' },
          { id: 's-ench-3', label: 'Положите предмет + лазурит не нужен — выберите нужные чары вручную и оплатите уровнем' },
          { id: 's-ench-4', label: 'Позже улучшите стол до Advanced Enchanting Infuser, чтобы снимать старые чары и ставить Починку/Сокровища' },
        ],
        keyItems: ['Enchanting Infuser', 'Advanced Enchanting Infuser', '15 книжных полок'],
        nuances: [
          'Advanced Enchanting Infuser позволяет не только накладывать сокровищные чары (Mending, Frost Walker), но и СНИМАТЬ ненужные чары/проклятия за опыт.',
          'Universal Enchants снимает лишние ванильные ограничения: например, можно комбинировать Защиту (Protection) или ставить чары на арбалеты/щиты/колья.',
          'Благодаря Enchantment Descriptions при наведении на любую книгу чар прямо в описании видно, что именно она делает.',
        ],
        tip: 'Сначала сделайте обычный Infuser, накопите 30+ уровней в данжах, а потом сразу апгрейдните до Advanced — сэкономите кучу жителей-библиотекарей.',
        prerequisites: ['q-start-tree'],
      },
      {
        id: 'q-start-villagers',
        chapterId: 'ch-start',
        title: 'Торговля и жители: Villager Trading Plus и Nether Villager Trader',
        mod: 'Villager Trading Plus · Nether Villager Trader · Better Village',
        difficulty: 'Средний',
        category: 'Комфорт',
        summary:
          'Используйте обновлённые деревни и торговцев в Незере, чтобы быстро добывать редкие книги, изумруды и материалы.',
        whyItMatters:
          'Villager Trading Plus улучшает интерфейс и механику сделок, а Better Village делает сами деревни намного богаче по луту.',
        steps: [
          { id: 's-vil-1', label: 'Исследуйте 2–3 деревни из Better Village и проверьте дома на скрытые сундуки' },
          { id: 's-vil-2', label: 'Заприметьте и сохраните точки Waystone рядом с лучшими деревнями' },
          { id: 's-vil-3', label: 'В Незере найдите торговца из Nether Villager Trader — у него уникальный пул товаров за ресурсы Ада' },
        ],
        keyItems: ['Изумруды', 'Lectern (кафедра)', 'Золотые слитки'],
        nuances: [
          'Осторожно: во время путешествий около деревень могут спавниться рейдеры из Illager Invasion и Takes a Pillage — лучше защищать торговые залы стенами и големами (Golem Overhaul).',
        ],
        prerequisites: ['q-start-waystones'],
      },
    ],
  },
  {
    id: 'ch-cozy',
    number: '02',
    title: 'Еда, фермерство, рыбалка и уют',
    shortTitle: 'Еда и уют',
    subtitle: 'Баффы от еды, виноделие, рыбалка, питомцы и обустройство дома',
    description:
      'Даже в хардкорной RPG-сборке хорошая кухня даёт мощнейшее восстановление здоровья и долгие баффы, а рыбалка Tide и питомцы делают базу живой. Эта глава про еду, вино, животных, караваны и декор.',
    stage: 'Этап 1–2 · Обустройство',
    banner: '/src/assets/images/banner_cozy_farm_1797679691243.jpg',
    mainMods: [
      "Farmer's Delight",
      "Chef's Delight",
      '[Let\'s Do] Vinery',
      'Tide',
      'Naturalist',
      'Adorable Hamster Pets',
      'Punchy Puppies',
      "Lucky's Cozyhome Refurnished",
      'Caravans',
    ],
    quests: [
      {
        id: 'q-cozy-fd',
        chapterId: 'ch-cozy',
        title: 'Полевая кухня Farmer\'s Delight и Chef\'s Delight',
        mod: "Farmer's Delight · Chef's Delight · AppleSkin",
        difficulty: 'Новичок',
        category: 'Комфорт',
        summary:
          'Соберите кухонный уголок с разделочной доской, плитой и кастрюлей, чтобы готовить еду с эффектом Nourishment и Comfort.',
        whyItMatters:
          'Обычные стейки быстро надоедают и не спасают в затяжном бою с боссами. Блюда Farmer\'s Delight дают длинную регенерацию и замедляют трату голода.',
        steps: [
          { id: 's-fd-1', label: 'Скрафтите Knife (нож) и Cutting Board (разделочную доску)' },
          { id: 's-fd-2', label: 'Поставьте Stove (плиту) и сверху Cooking Pot (кастрюлю)' },
          { id: 's-fd-3', label: 'Соберите дикие культуры: помидоры, капусту, лук и рис (растут в воде/равнинах)' },
          { id: 's-fd-4', label: 'Приготовьте первое сложное блюдо: Beef Stew, Pasta with Meatballs или Stuffed Pumpkin' },
        ],
        keyItems: ['Cutting Board', 'Cooking Pot', 'Stove', 'Rich Soil', 'Knife'],
        nuances: [
          'Эффект Comfort лечит вас постоянно, даже если голод не заполнен на 100%, а Nourishment полностью блокирует падение голода на время действия!',
          'Используйте Organic Compost (навоз/земля + солома + костная мука), чтобы получить Rich Soil — на ней овощи растут гораздо быстрее и не требуют перекапывания.',
          'Chef\'s Delight добавляет жителя-повара (Chef) и торговые прилавки с ингредиентами.',
        ],
        tip: 'Нож Farmer\'s Delight даёт больше кожи с животных и добывает солому (Straw) с травы — нужна для верёвок и компоста.',
        prerequisites: ['q-start-setup'],
      },
      {
        id: 'q-cozy-vinery',
        chapterId: 'ch-cozy',
        title: 'Виноградник и бочки: [Let\'s Do] Vinery',
        mod: '[Let\'s Do] Vinery',
        difficulty: 'Средний',
        category: 'Комфорт',
        summary:
          'Вырастите виноград, выжмите сок, сбродите его в старых бочках и получите напитки с уникальными боевыми баффами.',
        whyItMatters:
          'Выдержанные вина дают длительные эффекты вроде регенерации, сопротивления, скорости или силы — это отличное бесплатное дополнение к зельям перед боссами.',
        steps: [
          { id: 's-vin-1', label: 'Найдите дикий виноград (Red/White/Savanna/Taiga/Jungle Grape) и саженцы вишни' },
          { id: 's-vin-2', label: 'Постройте шпалеру (Grapevine Stem) для красного/белого винограда или решётку (Lattice) для остальных' },
          { id: 's-vin-3', label: 'Скрафтите Grapevine Pot (чан), закиньте виноград и попрыгайте в нём, чтобы отжать сок' },
          { id: 's-vin-4', label: 'Залейте сок в пустые винные бутылки и выдержите в Aging Barrel вместе с сахаром/яблоками/ягодами' },
        ],
        keyItems: ['Grapevine Pot', 'Aging Barrel', 'Wine Bottle', 'Cherry Wood'],
        nuances: [
          'Обратите внимание: часть видов винограда растёт только в определённых биомах, но саженцы также можно купить у Странствующего винодела (Wandering Winemaker).',
          'Выдерживать бутылки можно и в красивых полках (Wine Rack) в погребе для декора.',
        ],
        prerequisites: ['q-cozy-fd'],
      },
      {
        id: 'q-cozy-tide',
        chapterId: 'ch-cozy',
        title: 'Большая рыбалка и энциклопедия рыб: Tide',
        mod: 'Tide',
        difficulty: 'Новичок',
        category: 'Исследование',
        summary:
          'Ловите десятки новых видов рыб в океанах, пещерах, Аду, Энде и даже в лаве, заполняя журнал рыболова.',
        whyItMatters:
          'Tide превращает скучную ванильную рыбалку в полноценное хобби с удочками, крючками, наживкой, лавовой рыбалкой и редкими трофеями.',
        steps: [
          { id: 's-tide-1', label: 'Скрафтите Fishing Journal (журнал рыболова) или найдите рыболовную лавку' },
          { id: 's-tide-2', label: 'Поставьте Angler Workshop (верстак рыболова), чтобы менять лески, катушки и крючки на удочке' },
          { id: 's-tide-3', label: 'Скрафтите удочку улучшенного тира (Iron → Golden → Diamond/Netherite) для лавовой/глубоководной ловли' },
          { id: 's-tide-4', label: 'Попробуйте ловить в разных биомах, на разной высоте и в разное время суток' },
        ],
        keyItems: ['Angler Workshop', 'Fishing Journal', 'Custom Hooks & Bobbers', 'Lava Fishing Line'],
        nuances: [
          'Некоторые рыбы клюют только ночью, во время дождя или исключительно в глубоких пещерах/болотах.',
          'Выловленную рыбу часто можно жарить и использовать в блюдах, а редкие трофеи вешать на стены базы.',
        ],
        prerequisites: ['q-start-setup'],
      },
      {
        id: 'q-cozy-pets',
        chapterId: 'ch-cozy',
        title: 'Живой мир и питомцы: Naturalist, хомяки и щенки',
        mod: 'Naturalist · Adorable Hamster Pets · Punchy Puppies · Ribbits',
        difficulty: 'Новичок',
        category: 'Комфорт',
        summary:
          'Встретьте новых диких животных, приручите пушистых хомяков и новых собак, и найдите деревни лягушек Ribbits.',
        whyItMatters:
          'Мир вокруг базы становится намного живее, а некоторые питомцы и дропы животных полезны в крафте.',
        steps: [
          { id: 's-pet-1', label: 'Осмотрите ближайшие болота — там спавнятся очаровательные деревни лягушек Ribbits с музыкантами' },
          { id: 's-pet-2', label: 'Найдите в лесах/равнинах зверей из Naturalist (олени, медведи, птицы, светлячки, бабочки)' },
          { id: 's-pet-3', label: 'Приручите хомяка из Adorable Hamster Pets (семечками/овощами) и посадите на плечо' },
          { id: 's-pet-4', label: 'Заведите породистого щенка из Punchy Puppies для охраны дома' },
        ],
        keyItems: ['Сачок/банки', 'Корм для питомцев', 'Поводок'],
        nuances: [
          'Если увидите диких медведей или аллигаторов из Naturalist — на раннем этапе они легко убивают игрока без железной брони.',
          'В болотах у Ribbits можно выторговать милый декор и послушать их живой оркестр.',
        ],
        prerequisites: ['q-start-setup'],
      },
      {
        id: 'q-cozy-home',
        chapterId: 'ch-cozy',
        title: 'Обустройство базы и торговые караваны',
        mod: "Lucky's Cozyhome Refurnished · Too Many Paintings · Caravans",
        difficulty: 'Новичок',
        category: 'Комфорт',
        summary:
          'Украсьте дом мебелью, картинами и ждите бродячие торговые караваны с редкими товарами.',
        whyItMatters:
          'Когда вы возвращаетесь из Ада или Twilight Forest, приятно иметь настоящую функциональную базу с атмосферой.',
        steps: [
          { id: 's-home-1', label: 'Проверьте крафты мебели Lucky\'s Cozyhome Refurnished в REI/EMI (столы, лампы, кресла, шкафы)' },
          { id: 's-home-2', label: 'Украсьте стены новыми картинами из Too Many Paintings' },
          { id: 's-home-3', label: 'Заприметьте торговые караваны Caravans на дорогах и равнинах — у них бывают редкие вещи для приключений' },
        ],
        keyItems: ['Мебель Cozyhome', 'Картины', 'Изумруды для каравана'],
        nuances: [
          'Помните о моде Presence Footsteps (если добавили): по деревянным полам, коврам и камню шаги звучат совершенно по-разному.',
        ],
        prerequisites: ['q-start-setup'],
      },
    ],
  },
  {
    id: 'ch-rpg',
    number: '03',
    title: 'Боёвка, RPG, магия и экипировка',
    shortTitle: 'Боёвка и RPG',
    subtitle: 'Комбо-удары, аффиксы Tiered More, магия Spell Engine, реликвии и руды',
    description:
      'Сердце этой сборки — глубокая боевая система. Здесь соединяются комбо Better Combat, криты Critical Strike, перековка модификаторов Tiered More, заклинания Spell Engine, бижутерия Artifacts/Jewelry и десятки новых материалов от Mythic Metals до Gobber 2.',
    stage: 'Этап 2 · Развитие персонажа',
    banner: '/src/assets/images/banner_rpg_magic_1797679692102.jpg',
    mainMods: [
      'Better Combat',
      'Critical Strike',
      'Tiered More',
      "Kev's TieredZ Modifiers",
      "Kev's Attributes Panel",
      'Artifacts',
      'Accessories / Trinkets',
      'Jewelry',
      'Spell Engine',
      'Simply Swords / More',
      'Soulslike Weaponry',
      'Alloy Forgery',
      'Mythic Metals',
      'Gobber 2',
      'Warden Tools',
    ],
    quests: [
      {
        id: 'q-rpg-combat',
        chapterId: 'ch-rpg',
        title: 'Новая боёвка: Better Combat, Critical Strike и панель характеристик',
        mod: "Better Combat · Critical Strike · Kev's Attributes Panel",
        difficulty: 'Новичок',
        category: 'Бой и RPG',
        summary:
          'Перестройтесь с ванильного «клика по кд» на комбо-серии, двуручный бой и осознанный сбор шанса крита.',
        whyItMatters:
          'Большая часть оружия в сборке (двуручники, алебарды, косы, двойные кинжалы) работает именно через Better Combat и его радиус/тайминги.',
        steps: [
          { id: 's-cbt-1', label: 'Попробуйте взять два одноручных оружия (например, два меча или кинжала) — атаки пойдут по очереди' },
          { id: 's-cbt-2', label: 'Зажмите ЛКМ для автоматической серии комбо с правильным таймингом' },
          { id: 's-cbt-3', label: 'Откройте инвентарь и проверьте Kev\'s Attributes Panel — там собраны урон, крит-шанс, крит-урон и сила магии' },
          { id: 's-cbt-4', label: 'Помните о kevs_projectile_immunity_fix — он чинит урон частыми снарядами и спеллами' },
        ],
        keyItems: ['Двуручное оружие', 'Парные клинки', 'Панель характеристик'],
        nuances: [
          'У разного оружия разная дальность удара и форма взмаха (рубящий по дуге, колющий далеко вперёд).',
          'Better Combat позволяет бить сквозь высокую траву, не застревая на ней, и бить сразу нескольких мобов одним взмахом.',
          'Critical Strike добавляет RPG-статы Crit Chance и Crit Damage (в дополнение к ванильным критам в прыжке) — они отлично масштабируются с бижутерией и перековкой.',
        ],
        prerequisites: ['q-start-setup'],
      },
      {
        id: 'q-rpg-tiered',
        chapterId: 'ch-rpg',
        title: 'Качество и перековка: Tiered More и Kev\'s TieredZ Modifiers',
        mod: "Tiered More · Kev's TieredZ Modifiers",
        difficulty: 'Средний',
        category: 'Лут и руды',
        summary:
          'Изучите цветные модификаторы на оружии, броне и аксессуарах и научитесь перековывать статы на более высокий тир.',
        whyItMatters:
          'Более 160 положительных аффиксов из аддона Kev\'s TieredZ (без негативных дебаффов!) способны удвоить ваш урон, броню или силу заклинаний.',
        steps: [
          { id: 's-tier-1', label: 'Скрафтите любой предмет снаряжения и обратите внимание на цветное название и редкость' },
          { id: 's-tier-2', label: 'Найдите вкладку Reforge (Перековка) в окне кузнечного стола (Smithing Table)' },
          { id: 's-tier-3', label: 'Соберите основной материал предмета (например, алмаз/слиток) и попробуйте перековать слабый аффикс' },
          { id: 's-tier-4', label: 'Подберите нужные модификаторы: под мили, лук/арбалет или Spell Power (для магов)' },
        ],
        keyItems: ['Smithing Table', 'Аметист / Ресурс перековки', 'Редкие аффиксы (Legendary / Mythic)'],
        nuances: [
          'Kev\'s TieredZ Modifiers убирает негативные модификаторы, так что перековка почти всегда двигает вас вверх.',
          'ВАЖНО: в папке mods у вас были две версии `kevs-tieredz-modifiers` (`1.0.8.1` и `1.1.7`). Обязательно оставьте только `1.1.7`, иначе возможны баги.',
          'С установленным модом Equipment Compare и Item Borders качество и прибавки к характеристикам видно моментально.',
        ],
        warning: 'Проверьте, что старая версия kevs-tieredz-modifiers-1.0.8.1.jar удалена из папки mods!',
        prerequisites: ['q-rpg-combat'],
      },
      {
        id: 'q-rpg-accessories',
        chapterId: 'ch-rpg',
        title: 'Слоты бижутерии: Artifacts, Jewelry и Accessories',
        mod: 'Artifacts · Accessories · Trinkets · Jewelry · Additional RPG Jewelry',
        difficulty: 'Средний',
        category: 'Лут и руды',
        summary:
          'Заполните все слоты колец, ожерелий, перчаток, поясов и ботинок, чтобы получить двойной прыжок, вампиризм и иммунитеты.',
        whyItMatters:
          'Бижутерия даёт пассивные способности, которые часто сильнее самой брони: ночное зрение, защита от падения, дополнительное здоровье и прибавка к силе магии.',
        steps: [
          { id: 's-acc-1', label: 'Убедитесь, что установлен мост Accessories Compatibility Layer (без него Trinkets и Accessories конфликтуют)' },
          { id: 's-acc-2', label: 'Откройте меню слотов аксессуаров рядом с портретом персонажа в инвентаре' },
          { id: 's-acc-3', label: 'Скрафтите Jeweler\'s Kit (набор ювелира) или ищите драгоценные камни в данжах для колец/ожерелий Jewelry' },
          { id: 's-acc-4', label: 'Добудьте первые реликвии Artifacts из подземных лагерей (camps) и сундуков данжей' },
        ],
        keyItems: ["Jeweler's Kit", 'Рубины / Сапфиры / Топазы', 'Artifacts Camps', 'Кольца Spell Power'],
        nuances: [
          'В Artifacts часто встречаются мимики (сундуки-монстры в подземных лагерях) — проверяйте сундук ударом или луком, прежде чем открывать!',
          'Jewelry и Additional RPG Jewelry отлично бустят как физические характеристики, так и конкретные школы магии.',
        ],
        warning: 'Без Accessories Compatibility Layer часть колец и рюкзак могут не надеваться или пропадать из слотов.',
        prerequisites: ['q-start-backpack'],
      },
      {
        id: 'q-rpg-spell',
        chapterId: 'ch-rpg',
        title: 'Магическая система Spell Engine и Spell Power',
        mod: 'Spell Engine · Spell Power · More RPG Lib',
        difficulty: 'Средний',
        category: 'Магия',
        summary:
          'Разберитесь, как работают книги заклинаний, алтарь привязки спеллов, руны и характеристики силы магии.',
        whyItMatters:
          'Даже если вы играете воином, базовые хилы, щиты или баффы через Spell Engine сильно выручают в боях против боссов.',
        steps: [
          { id: 's-sp-1', label: 'Скрафтите Spell Binding Table (алтарь привязки заклинаний) — он связывает книгу с посохом/жезлом' },
          { id: 's-sp-2', label: 'Соберите базовые руны (зависит от наличия аддонов/лута) или проверьте доступные заклинания в REI/EMI' },
          { id: 's-sp-3', label: 'Подберите бижутерию и аффиксы Tiered More на Spell Power, Haste и Crit для выбранной стихии' },
          { id: 's-sp-4', label: 'Назначьте удобные клавиши применения заклинаний (обычно R / G / C / V) без конфликтов' },
        ],
        keyItems: ['Spell Binding Table', 'Посохи / Жезлы', 'Книги заклинаний', 'Аффиксы Spell Power'],
        nuances: [
          'В вашей сборке стоят ядра Spell Engine, Spell Power и More RPG Lib — конкретные школы заклинаний и предметы, дающие их, удобно отфильтровать в REI/EMI поиском по тегу `@spell_engine`.',
          'В окне характеристик Kev\'s Attributes Panel отображается точная сила каждой магической школы.',
        ],
        prerequisites: ['q-rpg-combat'],
      },
      {
        id: 'q-rpg-weapons',
        chapterId: 'ch-rpg',
        title: 'Арсенал: Simply Swords, Soulslike Weaponry, Knaves\' Needs и луки',
        mod: 'Simply Swords · Simply More · Soulslike Weaponry · Soulscraft · Simply Bows · Too Many Bows',
        difficulty: 'Средний',
        category: 'Бой и RPG',
        summary:
          'Сравните классы оружия: уникальные рунные клинки с пассивками, тяжёлое оружие в духе Dark Souls и десятки особых луков.',
        whyItMatters:
          'Обычный незеритовый меч в этой сборке — лишь середина пути. Уникальное оружие из Simply Swords и Soulslike Weaponry обладает спецспособностями и огромным уроном.',
        steps: [
          { id: 's-wp-1', label: 'Скрафтите первые профильные клинки Simply Swords (Katana, Twinblade, Glaive, Claymore, Halberd)' },
          { id: 's-wp-2', label: 'Ищите в сундуках и с боссов редкие Unique Weapons с особыми способностями (огонь, молния, вампиризм)' },
          { id: 's-wp-3', label: 'Попробуйте выбить душу/осколки для крафта легендарного оружия Soulslike Weaponry (Moonstone, Bloodlust и т.д.)' },
          { id: 's-wp-4', label: 'Выберите дальнобойный лук из Too Many Bows или Simply Bows (взрывные, ледяные, пробивающие стрелы)' },
        ],
        keyItems: ['Runic Tablet', 'Unique Weapons (Simply Swords)', 'Moonstone (Soulslike)', 'Особые луки Too Many Bows'],
        nuances: [
          'Simply More и Knaves\' Needs расширяют арсенал вариантами оружия из материалов других модов (включая редкие металлы).',
          'Soulscraft: Tarnished Legacy добавляет снаряжение и атмосферу в стиле соулслайков.',
          'Проверьте баланс: скрафтив ультимативные луки/мечи из Gobber 2 слишком рано, вы потеряете интерес к боёвке Simply Swords.',
        ],
        prerequisites: ['q-rpg-combat'],
      },
      {
        id: 'q-rpg-alloys',
        chapterId: 'ch-rpg',
        title: 'Металлургия: Alloy Forgery, Mythic Metals и Mythic Upgrades',
        mod: 'Alloy Forgery · Mythic Metals · Mythic Upgrades · Many More Ores',
        difficulty: 'Средний',
        category: 'Лут и руды',
        summary:
          'Постройте мультиблочную кузницу Alloy Forge и научитесь выплавлять эндгейм-сплавы (адамантит, мифрил, целестиум, оркалкум).',
        whyItMatters:
          'Alloy Forgery позволяет получать повышенный выход руд и варить мощнейшие сплавы, а Mythic Metals и Mythic Upgrades дают броню с пассивными эффектами.',
        steps: [
          { id: 's-al-1', label: 'Найдите новые руды в шахтах: Mithril, Adamantite, Orichalcum, Palladium, Runite, Aquite, Ruby/Sapphire' },
          { id: 's-al-2', label: 'Соберите кузницу Alloy Forge (контроллер Alloy Forge Controller + кольцо блоков выбранного тира, например кирпичи/глубинный сланец/базальт)' },
          { id: 's-al-3', label: 'Заправьте кузницу углём/лавой и выплавьте первые сложные сплавы (Bronze, Steel, Celestium, Metallurgium)' },
          { id: 's-al-4', label: 'Улучшите алмазную или незеритовую броню с помощью кузнечных шаблонов Mythic Upgrades' },
        ],
        keyItems: ['Alloy Forge Controller', 'Mithril / Adamantite / Orichalcum', 'Celestium / Star Platinum', 'Mythic Upgrades Templates'],
        nuances: [
          'Кузница Alloy Forgery бывает разных тиров (кирпичная Tier 1, сланцевая/призмариновая Tier 2, чёрный камень/эндстоун Tier 3) — высшие сплавы варятся только в кузнице нужного тира!',
          'Броня из Mythic Metals часто даёт скрытые свойства (например, Carmot — бонусное здоровье, Aquite — комфорт под водой, Stormyx — защита от магии).',
          'Из-за пересечения руд с Many More Ores и Tech Reborn обязательно держите Polymorph, чтобы выбирать нужный рецепт.',
        ],
        prerequisites: ['q-start-tree'],
      },
      {
        id: 'q-rpg-endgear',
        chapterId: 'ch-rpg',
        title: 'Топовая броня: Warden Tools, DragonLoot и Gobber 2',
        mod: 'Warden Tools · DragonLoot · Gobber 2',
        difficulty: 'Продвинутый',
        category: 'Лут и руды',
        summary:
          'Соберите финальные комплекты брони и инструментов перед покорением боссов и космоса.',
        whyItMatters:
          'Эти три мода формируют верхнюю планку защиты и урона в сборке.',
        steps: [
          { id: 's-eg-1', label: 'Добудьте Echo Shards и Warden drops в Древнем городе для крафта экипировки Warden Tools' },
          { id: 's-eg-2', label: 'После победы над Драконом соберите чешую (Dragon Scales) для крафта брони и наковальни DragonLoot' },
          { id: 's-eg-3', label: 'По желанию соберите Gobber 2 (руда в Верхнем мире → Незер → Энд) для мощных колец, посохов и брони' },
        ],
        keyItems: ['Warden Armor / Tools', 'Dragon Scales (DragonLoot)', 'Gobber / Nether Gobber / End Gobber', 'Gobber Rings'],
        nuances: [
          'Предупреждение о балансе: Gobber 2 (особенно End Gobber и кольца полёта/лечения/неуязвимости) намного сильнее большинства RPG-модов. Используйте его ближе к эндгейму, если хотите честного боя.',
          'Проверьте, что в папке mods нет файла-ярлыка `Gobber2-Fabric-1.21.1-2.10.28 (1).jar.lnk`.',
        ],
        warning: 'Gobber 2 способен полностью «сломать» сложность Twilight Forest и ранних боссов — лучше не спешить с ним.',
        prerequisites: ['q-rpg-alloys'],
      },
    ],
  },
];
