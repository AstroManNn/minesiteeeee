import type { Chapter } from '../types/quest';

export const LATE_CHAPTERS: Chapter[] = [
  {
    id: 'ch-explore',
    number: '04',
    title: 'Мир, данжи, Ад и Энд',
    shortTitle: 'Мир, Ад и Энд',
    subtitle: 'Структуры, биомы, опасные мобы, End Remastered и True Ending',
    description:
      'Ваш мир набит десятками новых биомов, мегаданжей и усиленных мобов. Кроме того, в обычный Энд теперь нельзя попасть с 12 простыми Очами Эндера — вам нужно пройти квест End Remastered и сразиться с переработанным Драконом True Ending.',
    stage: 'Этап 2–3 · Исследование',
    banner: '/src/assets/images/realm_dimensions_1797679055267.jpg',
    mainMods: [
      'Oh The Biomes We\'ve Gone',
      'Mystic\'s Biomes',
      'When Dungeons Arise',
      'YUNG\'s Structures',
      'Structory',
      'BetterNether',
      'BetterEnd',
      'Hybrid Aquatic',
      'Illager Invasion',
      'End Remastered',
      'True Ending',
    ],
    quests: [
      {
        id: 'q-exp-biomes',
        chapterId: 'ch-explore',
        title: 'Биомы и опасные обитатели суши и моря',
        mod: 'Oh The Biomes We\'ve Gone · Mystic\'s Biomes · Hybrid Aquatic · Overhaul-мобы',
        difficulty: 'Новичок',
        category: 'Исследование',
        summary:
          'Исследуйте новые континенты и океаны, и запомните новых криперов, пауков, зомби и рейдеров.',
        whyItMatters:
          'Знакомые мобы ведут себя иначе: криперы меняют форму под биом, пауки опаснее, а в океанах водятся хищники из Hybrid Aquatic.',
        steps: [
          { id: 's-ex-1', label: 'Прогуляйтесь по уникальным биомам BYG и Mystic\'s Biomes и соберите редкие саженцы' },
          { id: 's-ex-2', label: 'Изучите океаны Hybrid Aquatic (акулы, скаты, глубоководные рыбы и жемчуг)' },
          { id: 's-ex-3', label: 'Понаблюдайте за вариантами мобов из Creeper / Spider / Golem Overhaul и Zombie Variants' },
          { id: 's-ex-4', label: 'Будьте готовы к засадам Illager Invasion и Takes a Pillage (появляются новые виды разбойников и башни)' },
        ],
        keyItems: ['Редкая древесина BYG', 'Морской лут Hybrid Aquatic', 'Щит против новых рейдеров'],
        nuances: [
          'В настройках Oh The Biomes We\'ve Gone рекомендуется отключить генерацию биомов BYG в Незере и Энде, чтобы BetterNether и BetterEnd работали чисто без артефактов на границах чанков.',
          'Некоторые криперы из Creeper Overhaul дружелюбнее или накладывают особые эффекты вместо стандартного взрыва.',
          'Golem Overhaul добавляет десятки полезных големов-помощников — обязательно изучите их рецепты в REI/EMI.',
        ],
        prerequisites: ['q-start-waystones'],
      },
      {
        id: 'q-exp-dungeons',
        chapterId: 'ch-explore',
        title: 'Мегаданжи и сокровищницы мира',
        mod: "When Dungeons Arise · YUNG's · Structory · The Lost Castle · Underground Bunkers",
        difficulty: 'Средний',
        category: 'Исследование',
        summary:
          'Зачищайте многоуровневые крепости, воздушные корабли, подземные бункеры и обновлённые шахты YUNG\'s.',
        whyItMatters:
          'Именно здесь прячутся редкие артефакты, книги чар, ресурсы Mythic Metals, ключи к боссам и глаза для End Remastered.',
        steps: [
          { id: 's-dn-1', label: 'Зачистите хотя бы одно подземелье или шахту YUNG\'s Better Dungeons / Mineshafts' },
          { id: 's-dn-2', label: 'Осмотрите башни и руины Structory / Structory: Towers и бункер Underground Bunkers' },
          { id: 's-dn-3', label: 'Подготовьте зелья/еду и штурмуйте крепость или воздушный корабль из When Dungeons Arise' },
          { id: 's-dn-4', label: 'Найдите и пройдите замок The Lost Castle (tlc) — внутри хороший эндгейм-лут' },
        ],
        keyItems: ['Щит и лук', 'Шалкеры / Рюкзак для лута', 'Факелы / Динамический свет'],
        nuances: [
          'В When Dungeons Arise очень плотные спавнеры — ломайте их факелами/киркой и берите с собой еду из Farmer\'s Delight с эффектом Comfort.',
          'Если играете с большим радиусом прорисовки, заранее прогрузите мир через команду /chunky, чтобы генерация огромных замков не подвешивала FPS.',
        ],
        tip: 'Отмечайте на JourneyMap входы в крупные бункеры и крепости — позже туда удобно вернуться за реликвиями.',
        prerequisites: ['q-rpg-combat'],
      },
      {
        id: 'q-exp-nether',
        chapterId: 'ch-explore',
        title: 'Новый Незер: BetterNether, YUNG\'s Fortresses и Moog\'s Structures',
        mod: 'BetterNether · YUNG\'s Better Nether Fortresses · Moog\'s Nether Structures · Hopo Better Ruined Portals',
        difficulty: 'Средний',
        category: 'Измерения',
        summary:
          'Покорите обновлённый Ад с новыми рудами, городами, огромными крепостями и цинцинназитом.',
        whyItMatters:
          'BetterNether открывает новые биомы и печи, а в крепостях YUNG\'s и Moog\'s лежат необходимые глаза End Remastered и незеритовые шаблоны.',
        steps: [
          { id: 's-nt-1', label: 'Найдите разрушенный портал Hopo Better Ruined Portals и соберите обсидиан' },
          { id: 's-nt-2', label: 'В Аду сразу поставьте Waystone и защитите его от гастов' },
          { id: 's-nt-3', label: 'Добудьте Cincinnasite (цинцинназит) и Nether Ruby для экипировки и декора BetterNether' },
          { id: 's-nt-4', label: 'Найдите огромную крепость YUNG\'s Better Nether Fortress и структуру Moog\'s Nether Structures' },
        ],
        keyItems: ['Cincinnasite', 'Nether Ruby', 'Blaze Rods', 'Странствующие торговцы Ада'],
        nuances: [
          'Крепости YUNG\'s гораздо больше ванильных — ставьте метки на входе, чтобы не заблудиться в лабиринте.',
          'В BetterNether можно плавить руды в особых печах, а из адских грибов и тростника делать крепкий декор.',
          'Осторожно: здесь же спавнится один из боссов BOMD (Nether Gauntlet) и глаз End Remastered (Nether Eye).',
        ],
        prerequisites: ['q-exp-dungeons'],
      },
      {
        id: 'q-exp-endrem',
        chapterId: 'ch-explore',
        title: '12 уникальных глаз: End Remastered',
        mod: 'End Remastered',
        difficulty: 'Продвинутый',
        category: 'Исследование',
        summary:
          'Обычные Очи Эндера больше НЕ открывают портал в Энд — нужно собрать 12 разных уникальных глаз со всего мира.',
        whyItMatters:
          'Это главный сквозной квест сборки, который заставляет побывать в пустынях, океанах, бастионах, крепостях, особняках и сразиться с боссами.',
        steps: [
          { id: 's-er-1', label: 'Откройте вкладку «Боссы и миры» в этом квест-буке — там полный список всех 16 глаз и где их искать' },
          { id: 's-er-2', label: 'Скрафтите любой глаз для нахождения крепости (подойдут глаза End Remastered при броске)' },
          { id: 's-er-3', label: 'Соберите минимум 12 РАЗНЫХ глаз (повторки не считаются!)' },
          { id: 's-er-4', label: 'Вставьте все 12 глаз в рамку портала в крепости и активируйте Энд' },
        ],
        keyItems: ['12 уникальных глаз End Remastered', 'Waystone у портала'],
        nuances: [
          'Важнейший нюанс: в рамку портала можно вставить только 1 глаз каждого вида (всего в моде 16 видов, но для портала достаточно любых 12).',
          'Часть глаз падает с боссов (Иссушитель, Древний страж, Дракон/Заклинатель), часть лежит в сундуках (Океанские монументы, Бастионы, Пирамиды, Древний город), часть крафтится (Undead Eye / Witch Eye / Exotic Eye).',
          'Не забудьте поставить Waystone прямо у рамки портала!',
        ],
        tip: 'Для поиска нужных структур используйте отметки на JourneyMap или по желанию докачайте Explorer\'s Compass.',
        prerequisites: ['q-exp-nether'],
      },
      {
        id: 'q-exp-dragon',
        chapterId: 'ch-explore',
        title: 'Переработанный Дракон True Ending и новый Энд BetterEnd',
        mod: 'True Ending · BetterEnd · Moog\'s End Structures · DragonLoot',
        difficulty: 'Продвинутый',
        category: 'Боссы',
        summary:
          'Выдержите многофазовый бой против обновлённого Дракона Энда, а затем отправляйтесь на острова BetterEnd.',
        whyItMatters:
          'True Ending превращает ванильного дракона в серьёзного рейдового босса с новыми атаками, а BetterEnd делает внешние острова самым красивым измерением в игре.',
        steps: [
          { id: 's-dr-1', label: 'Подготовьте: зелья медленного падения, золотые яблоки/еду Vinery+FD, лук и хорошую броню' },
          { id: 's-dr-2', label: 'Войдите в Энд, изучите новые фазы Дракона True Ending и уничтожьте кристаллы' },
          { id: 's-dr-3', label: 'Победите Дракона и заберите Драконью чешую для DragonLoot' },
          { id: 's-dr-4', label: 'Перейдите через врата во внешний Энд: добывайте Terminite, Thallasium и Aeternium в BetterEnd' },
        ],
        keyItems: ['Зелья Slow Falling', 'Aeternium Ingot (BetterEnd)', 'Dragon Scales', 'Элитры'],
        nuances: [
          'True Ending добавляет дракону новые атаки, лазер/залпы и фазовые переходы — не стойте на месте под центром острова.',
          'В BetterEnd есть свои уникальные алтари, наковальни (Anvil), плавильни и десятки биомов — не забудьте прихватить Moog\'s End Structures для топового лута.',
          'В Энде также открывается End Gobber (Gobber 2) и астральная руда.',
        ],
        warning: 'Проверьте, что включены слоты под тотем или надёжное зелье медленного падения — True Ending легко сбрасывает в бездну.',
        prerequisites: ['q-exp-endrem'],
      },
      {
        id: 'q-exp-raids',
        chapterId: 'ch-explore',
        title: 'Рейды, караваны и новые разбойники',
        mod: 'Illager Invasion · It Takes a Pillage · Caravans · Platinum Trim',
        difficulty: 'Средний',
        category: 'Бой и RPG',
        estimatedTime: '20 мин',
        summary:
          'Переживите усиленные набеги и аванпосты, добудьте новые тотемы и декоративные отделки брони.',
        whyItMatters:
          'Обычные рейды с Illager Invasion и It Takes a Pillage превращаются в полноценные мини-ивенты с алхимиками, архимагами и богатой добычей.',
        steps: [
          { id: 's-rd-1', label: 'Укрепите любимую деревню стеной и парой големов (Golem Overhaul) до запуска рейда' },
          { id: 's-rd-2', label: 'Зачистите лагерь или башню из It Takes a Pillage, чтобы собрать трофеи и ресурсы' },
          { id: 's-rd-3', label: 'Познакомьтесь с бродячим караваном Caravans и проверьте редкие товары за изумруды' },
          { id: 's-rd-4', label: 'Добудьте редкие чародейские/платиновые шаблоны и украсьте броню (Platinum Trim)' },
        ],
        keyItems: ['Тотем бессмертия', 'Щит против арбалетов', 'Изумруды для каравана'],
        nuances: [
          'Новые разбойники умеют кидать зелья, ставить ловушки и усиливать союзников — в первую очередь фокусируйте магов и лекарей.',
          'Если хотите пофармить тотемы, стройте точку рейда подальше от основной торговой деревни.',
        ],
        warning: 'Активируя Bad Omen в деревне из Better Village, будьте готовы к гораздо более плотным волнам врагов.',
        prerequisites: ['q-exp-dungeons'],
      },
    ],
  },
  {
    id: 'ch-realms',
    number: '05',
    title: 'Новые измерения и мировые боссы',
    shortTitle: 'Измерения и боссы',
    subtitle: 'Twilight Forest, Deeper and Darker, Eternal Starlight, Paradise Lost, Afterdark и BOMD',
    description:
      'Помимо Незера и Энда в сборке целых ПЯТЬ отдельных измерений и серия мировых боссов из Bosses of Mass Destruction. Каждое измерение имеет собственные правила входа, биомы и уникальную прогрессию.',
    stage: 'Этап 3 · Приключения',
    banner: '/src/assets/images/realm_combat_boss_1797679056437.jpg',
    mainMods: [
      'Bosses of Mass Destruction',
      'Twilight Forest',
      'Deeper and Darker',
      'Eternal Starlight',
      'Paradise Lost',
      'The Afterdark',
      'Enhanced Boss Bars',
    ],
    quests: [
      {
        id: 'q-rlm-bomd',
        chapterId: 'ch-realms',
        title: 'Четыре мировых титана: Bosses of Mass Destruction (BOMD)',
        mod: 'Bosses of Mass Destruction · Enhanced Boss Bars',
        difficulty: 'Продвинутый',
        category: 'Боссы',
        summary:
          'Отыщите и победите 4 уникальных боссов в разных измерениях, чтобы получить мощные реликвии и ресурсы.',
        whyItMatters:
          'BOMD — одни из самых зрелищных боссов на Fabric: у каждого своя арена, честные телеграфы атак и уникальный дроп (например, Void Lily, Soul Star).',
        steps: [
          { id: 's-bm-1', label: 'Night Lich (Верхний мир): скрафтите Soul Star, следуйте за ней к ледяной башне в холодных биомах' },
          { id: 's-bm-2', label: 'Nether Gauntlet (Незер): найдите арену-куб в глубинах Ада (можно искать глазами/разведкой)' },
          { id: 's-bm-3', label: 'Obsidilith (Энд): найдите обсидиановую арену на внешних островах Энда' },
          { id: 's-bm-4', label: 'Void Blossom (Верхний мир): найдите подземную арену Void Blossom с помощью Void Lily' },
        ],
        keyItems: ['Soul Star', 'Void Lily', 'Ancient Anima', 'Blazing Eye', 'Obsidian Heart'],
        nuances: [
          'Enhanced Boss Bars делает полоски здоровья всех боссов стильными и читаемыми.',
          'На Night Lich обязательно берите щит и дистанционное оружие — босс часто телепортируется и атакует проджектайлами.',
          'Подробные советы по каждому из 4 боссов смотрите во вкладке «Боссы и миры».',
        ],
        prerequisites: ['q-rpg-weapons'],
      },
      {
        id: 'q-rlm-twilight',
        chapterId: 'ch-realms',
        title: 'Сумеречный лес: Twilight Forest (строгий порядок)',
        mod: 'Twilight Forest',
        difficulty: 'Средний',
        category: 'Измерения',
        summary:
          'Откройте портал в сказочный лес и пройдите жёстко связанную цепочку из 8 боссов и биомов.',
        whyItMatters:
          'В Twilight Forest нельзя идти сразу к финальному замку: закрытые биомы защищены магическими барьерами (слепота, мороз, кислотный дождь), пока вы не победите предыдущего босса!',
        steps: [
          { id: 's-tf-1', label: 'Выкопайте яму 2×2×1, залейте водой, обсадите цветами/грибами/саженцами по краю и бросьте алмаз' },
          { id: 's-tf-2', label: 'Сразу поставьте Waystone у входа и скрафтите Magic Map (нужен Raven Feather из воронов)' },
          { id: 's-tf-3', label: 'Пройдите цепочку: Naga → Twilight Lich → Minoshroom (Labyrinth) → Hydra' },
          { id: 's-tf-4', label: 'Пройдите вторую ветку: Knight Phantom → Ur-Ghast → Alpha Yeti → Snow Queen' },
        ],
        keyItems: ['Magic Map Focus', 'Алмаз для портала', 'Naga Scale', 'Fiery Blood / Tears', 'Trophy'],
        nuances: [
          'Если зайти в неразблокированный биом, на экране появятся иконки-запреты и дебаффы — просто откройте достижения (Advancements), там показан точный следующий шаг.',
          'На Hydra не стойте на месте и отражайте её огненные шары ударом.',
          'Полный интерактивный список всех боссов Twilight Forest в нужном порядке есть во вкладке «Боссы и миры».',
        ],
        prerequisites: ['q-rpg-combat'],
      },
      {
        id: 'q-rlm-deeper',
        chapterId: 'ch-realms',
        title: 'Глубины и тьма: Deeper and Darker (Otherside)',
        mod: 'Deeper and Darker',
        difficulty: 'Продвинутый',
        category: 'Измерения',
        summary:
          'Победите Надзирателя (Warden) в Древнем городе, зажгите огромную рамку и войдите в мрачное измерение Otherside.',
        whyItMatters:
          'Otherside даёт одни из лучших эндгейм-материалов, элитры с бонусами (Soul Elytra) и жуткую атмосферу.',
        steps: [
          { id: 's-dd-1', label: 'Найдите Ancient City (Древний город) и расчистите путь к огромному порталу в центре' },
          { id: 's-dd-2', label: 'Победите Warden и заберите Heart of the Deep' },
          { id: 's-dd-3', label: 'Скрафтите Warden Helmet (снимает тьму в Otherside!) и проверьте, что все блоки Sculk Veins сняты с внутренней рамки' },
          { id: 's-dd-4', label: 'Зажгите портал Heart of the Deep и исследуйте Otherside (Ancient Temple, Echoing Forest)' },
        ],
        keyItems: ['Heart of the Deep', 'Warden Helmet / Armor', 'Soul Elytra', 'Echo Shards'],
        nuances: [
          'Частая ошибка новичков: портал не зажигается, если на внутренней грани рамки осталась хотя бы одна скалк-жилка (sculk vein) — аккуратно счистите их мотыгой!',
          'Без Warden Helmet в Otherside постоянно накладывается эффект Darkness — сделайте его сразу, как выбьете материалы.',
        ],
        warning: 'Соберите сначала хорошую броню (Mythic Metals / Tiered More) и еду с Comfort, прежде чем вызывать Warden.',
        prerequisites: ['q-exp-dungeons'],
      },
      {
        id: 'q-rlm-starlight',
        chapterId: 'ch-realms',
        title: 'Звёздный мир: Eternal Starlight',
        mod: 'Eternal Starlight',
        difficulty: 'Продвинутый',
        category: 'Измерения',
        summary:
          'Откройте портал в кристально-звёздное измерение, найдите Хранителя Врат и победите новых боссов.',
        whyItMatters:
          'Одно из самых красивых и масштабных новых измерений на 1.21.1 со своими квестами, рудами, метеорами и впечатляющими боссами.',
        steps: [
          { id: 's-es-1', label: 'Найдите в Верхнем мире Seeking Eye (или обратитесь к структуре с Хранителем Врат — Gatekeeper)' },
          { id: 's-es-2', label: 'Победите или пройдите испытание Gatekeeper, чтобы получить Orb of Prophecy (сфера пророчества)' },
          { id: 's-es-3', label: 'Активируйте портал Eternal Starlight (обрамлённый stone/chiseled stone в руинах) и войдите внутрь' },
          { id: 's-es-4', label: 'Сразитесь со Starlight Golem и Lunar Monstrosity, собирая звёздные руды и кристаллы' },
        ],
        keyItems: ['Orb of Prophecy', 'Seeking Eye', 'Starlit Materials', 'Книга прогрессии Eternal Starlight'],
        nuances: [
          'Внутри измерения следите за системой времени суток и световыми кристаллами — многие мобы и рецепты завязаны на фазу неба.',
          'У Gatekeeper в Верхнем мире можно не только драться, но и иногда торговаться/договариваться — проверьте подсказки при встрече.',
        ],
        prerequisites: ['q-exp-dungeons'],
      },
      {
        id: 'q-rlm-paradise',
        chapterId: 'ch-realms',
        title: 'Небесные острова: Paradise Lost',
        mod: 'Paradise Lost',
        difficulty: 'Средний',
        category: 'Измерения',
        summary:
          'Постройте портал в облачное измерение (духовный наследник Aether), исследуйте летающие храмы и облака.',
        whyItMatters:
          'Полная противоположность мрачному Otherside: светлое небо, новые левитирующие руды, лабиринты и необычная физика падения.',
        steps: [
          { id: 's-pl-1', label: 'Постройте классическую рамку портала из блоков Bloated/Calcite/Glowstone (проверьте точный блок Paradise Lost в REI/EMI — обычно Glowstone/связанный портал)' },
          { id: 's-pl-2', label: 'Активируйте портал ведром воды (как в классическом Эфире)' },
          { id: 's-pl-3', label: 'Исследуйте летающие острова и найдите Floestone / Ambirite / Olvite руды' },
          { id: 's-pl-4', label: 'Возьмите с собой парашют/зелья медленного падения — если упадёте с острова, вернётесь в Верхний мир' },
        ],
        keyItems: ['Рамка портала (проверить блок в REI)', 'Ведро воды', 'Olvite / Cherine / Surtrum'],
        nuances: [
          'Падение за пределы небесных островов перебрасывает вас в небо Верхнего мира — не забудьте элитры или ведро воды/крюк Toffy\'s Hooks!',
          'Рецепт точной рамки портала и активатора всегда можно подсмотреть через поиск `@paradise_lost` в REI/EMI.',
        ],
        prerequisites: ['q-start-waystones'],
      },
      {
        id: 'q-rlm-afterdark',
        chapterId: 'ch-realms',
        title: 'Вечный мрак и пещеры: The Afterdark',
        mod: 'The Afterdark',
        difficulty: 'Продвинутый',
        category: 'Измерения',
        summary:
          'Проникните в пещерное измерение без неба, где полно редких руд и опасных засад в темноте.',
        whyItMatters:
          'Отличное место для фарма руд и испытаний на внимательность с динамическим светом.',
        steps: [
          { id: 's-adk-1', label: 'Проверьте в REI/EMI катализатор активации портала The Afterdark (используется Deepslate/Ancient портал и тёмный активатор)' },
          { id: 's-adk-2', label: 'Возьмите с собой максимум факелов, факельный лук или броню/предметы с LambDynamicLights' },
          { id: 's-adk-3', label: 'Исследуйте биомы The Afterdark, соберите редкий лут и не потеряйте обратный Waystone' },
        ],
        keyItems: ['Факелы / Фонари', 'Waystone', 'Катализатор портала Afterdark'],
        nuances: [
          'Благодаря LambDynamicLights факел во второй руке реально освещает пещеры вокруг вас в реальном времени — это буквально спасает жизнь в The Afterdark.',
        ],
        prerequisites: ['q-rpg-alloys'],
      },
      {
        id: 'q-rlm-golems',
        chapterId: 'ch-realms',
        title: 'Опасные мобы и новые защитники: Overhaul-серия',
        mod: 'Creeper Overhaul · Spider Overhaul · Golem Overhaul',
        difficulty: 'Средний',
        category: 'Исследование',
        estimatedTime: '15 мин',
        summary:
          'Разберитесь, какие новые криперы и пауки опаснее ванильных, и соберите собственных големов для защиты базы.',
        whyItMatters:
          'В ночных походах и данжах знание повадок обновлённых мобов спасает от нелепых смертей, а големы реально держат периметр деревни.',
        steps: [
          { id: 's-ov-1', label: 'Изучите рецепты новых големов через поиск @golemoverhaul в REI (медный, угольный, соломенный и др.)' },
          { id: 's-ov-2', label: 'Постройте хотя бы одного защитного голема рядом с входом на базу или фермой жителей' },
          { id: 's-ov-3', label: 'Соблюдайте дистанцию против биомных криперов (Creeper Overhaul) — многие взрываются с эффектами или быстрее сближаются' },
          { id: 's-ov-4', label: 'В пещерах и джунглях не стойте под потолком — Spider Overhaul делает пауков намного опаснее в тесных туннелях' },
        ],
        keyItems: ['Големы Golem Overhaul', 'Щит / отбрасывание', 'Факелы для освещения базы'],
        nuances: [
          'Часть големов из Golem Overhaul выполняет мирные функции или помогает отбиваться от мелких набегов рейдеров.',
          'Ставьте вокруг базы плотную линию освещения — благодаря LambDynamicLights удобно сразу видеть тёмные карманы.',
        ],
        prerequisites: ['q-exp-biomes'],
      },
    ],
  },
  {
    id: 'ch-tech',
    number: '06',
    title: 'Технологии, энергия и AE2',
    shortTitle: 'Технологии и AE2',
    subtitle: 'Tech Reborn, Powah, Applied Energistics 2 (Fabricated) и компьютеры CC: Tweaked',
    description:
      'Пора перестать хранить 1000 предметов в 40 деревянных сундуках. В этой главе вы выстроите энергетику (Powah / Tech Reborn), запустите цифровую систему хранения с автокрафтом (AE2) и при желании автоматизируете базу программами Lua (CC: Tweaked).',
    stage: 'Этап 3 · Индустриализация',
    banner: '/src/assets/images/banner_tech_ae2_1797679692255.jpg',
    mainMods: [
      'Tech Reborn',
      'Powah',
      'AE2 Fabricated',
      'CC: Tweaked',
      'PeripheralWorks',
      "Tom's Peripherals",
    ],
    quests: [
      {
        id: 'q-tech-powah',
        chapterId: 'ch-tech',
        title: 'Первая стабильная энергия: Powah!',
        mod: 'Powah',
        difficulty: 'Средний',
        category: 'Техно',
        summary:
          'Настройте генераторы, батареи (Energy Cell), беспроводную зарядку и реакторы Powah для питания всей базы.',
        whyItMatters:
          'Powah — самый простой и мощный способ получить энергию (FE / Energy) для AE2, Ad Astra и многих машин.',
        steps: [
          { id: 's-pw-1', label: 'Добудьте Uraninite Ore в шахтах и скрафтите Dielectric Paste (уголь + глина + блейз-порошок)' },
          { id: 's-pw-2', label: 'Соберите первый Furnator или Magmator (Starter/Basic) — Magmator работает на бесконечной лаве' },
          { id: 's-pw-3', label: 'Скрафтите Energizing Orb и 2–4 Energizing Rods, чтобы заряжать Energized Steel, Blazing Crystal и Niotic Crystal' },
          { id: 's-pw-4', label: 'Поставьте Ender Cell / Ender Gate и Player Transmitter для беспроводного питания инвентаря и базы' },
        ],
        keyItems: ['Dielectric Paste', 'Energizing Orb & Rods', 'Magmator / Thermo Generator', 'Uraninite', 'Energy Cell'],
        nuances: [
          'Thermo Generator на блоке лавы (или Blazing Crystal) + вода вырабатывает энергию ВЕЧНО вообще без топлива — лучший пассивный генератор в игре.',
          'Energizing Orb автоматически забирает нужную энергию от стоящих рядом Energizing Rods (подключённых к сети).',
          'Помните: у вас стоит Fabric-порт Powah — для передачи энергии в Tech Reborn / Ad Astra иногда лучше ставить буфер Energy Cell между ними.',
        ],
        tip: 'Постройте Thermo Generator (Nitro тир) позже: один блок даст столько энергии, что хватит на всю ME-сеть и космос.',
        prerequisites: ['q-start-tree'],
      },
      {
        id: 'q-tech-reborn',
        chapterId: 'ch-tech',
        title: 'Промышленность и удвоение руд: Tech Reborn',
        mod: 'Tech Reborn',
        difficulty: 'Средний',
        category: 'Техно',
        summary:
          'Пройдите путь от паровых/железных механизмов до Industrial Grinder, Blast Furnace и Matter Fabricator.',
        whyItMatters:
          'Tech Reborn открывает классическую индустриальную переработку руд (x2–x3 выход ресурсов), сжатие пластин, провода и продвинутые машины.',
        steps: [
          { id: 's-tr-1', label: 'Найдите Rubber Tree (каучуковое дерево), скрафтите Treetap (краник) и соберите Sap → Rubber' },
          { id: 's-tr-2', label: 'Скрафтите Extractor (резина), Compressor (пластины) и Grinder (дробилка для удвоения руд)' },
          { id: 's-tr-3', label: 'Сделайте Electric Furnace и первые Solar Panel / Generator с медными проводами' },
          { id: 's-tr-4', label: 'Выйдите на Industrial Blast Furnace (мультиблок для титана/вольфрама) и Industrial Grinder' },
        ],
        keyItems: ['Rubber (каучук)', 'Treetap', 'Grinder / Compressor / Extractor', 'Industrial Blast Furnace', 'Iridium / Titanium'],
        nuances: [
          'Tech Reborn и AE2 Fabricated используют совместимую систему энергии Team Reborn Energy, но следите за тирами кабелей/напряжения в Tech Reborn!',
          'Интеграция Tech Reborn с REI уже встроена прямо в мод — отдельные плагины не нужны.',
          'Бензопила, бур и нано/квантовая броня Tech Reborn отлично работают в связке с зарядкой из Powah.',
        ],
        prerequisites: ['q-tech-powah'],
      },
      {
        id: 'q-tech-ae2-start',
        chapterId: 'ch-tech',
        title: 'Цифровой склад: Applied Energistics 2 (ME-сеть)',
        mod: 'AE2 Fabricated',
        difficulty: 'Продвинутый',
        category: 'Техно',
        summary:
          'Объедините ВСЕ свои сундуки, руды и реликвии в один терминал с мгновенным поиском и крафтом прямо из сети.',
        whyItMatters:
          'После ~30 часов в сборке на 200 модов ручная сортировка сундуков становится невыносимой. AE2 решает эту проблему навсегда.',
        steps: [
          { id: 's-ae-1', label: 'Скрафтите Meteorite Compass, найдите упавший метеорит и заберите все 4 Press (пресса) из центра!' },
          { id: 's-ae-2', label: 'Добудьте Certus Quartz, Charged Certus Quartz и сделайте Fluix Crystal (бросить в воду: Charged Certus + Redstone + Nether Quartz)' },
          { id: 's-ae-3', label: 'Скрафтите Inscriber (2 штуки удобно!), сделайте Logic / Calculation / Engineering Processors' },
          { id: 's-ae-4', label: 'Поставьте Energy Acceptor (или ME Controller), ME Drive с дисками (1k/4k/16k) и ME Crafting Terminal' },
        ],
        keyItems: ['Meteorite Compass', '4 Inscriber Presses', 'Fluix Crystal', 'ME Drive', 'ME Crafting Terminal', 'ME Storage Cell'],
        nuances: [
          'Один стандартный кабель AE2 (Fluix Cable) проводит до 8 каналов (устройств), плотный (Dense Cable) — до 32 каналов. На старте с головой хватит 4–6 устройств без контроллера.',
          'ХИТРОСТЬ: не кладите в ME-ячейки 100 разных мечей и брони с уникальными аффиксами Tiered More — каждая уникальная вещь занимает 1 из 63 доступных «типов» ячейки! Для брони/инструментов оставьте обычный сундук и подключите к нему ME Storage Bus.',
          'AE2 Fabricated на 1.21.1 нативно поддерживает REI и EMI (но НЕ JEI — поэтому мы рекомендовали удалить JEI).',
        ],
        warning: 'Если держать в ME-сети много не-стакающегося лута с аффиксами, вы быстро забьёте лимит 63 типов на ячейке.',
        prerequisites: ['q-tech-powah'],
      },
      {
        id: 'q-tech-ae2-auto',
        chapterId: 'ch-tech',
        title: 'Автокрафт и дерево рецептов AE2',
        mod: 'AE2 Fabricated · EMI / REI',
        difficulty: 'Продвинутый',
        category: 'Техно',
        summary:
          'Научите базу сама изготавливать процессоры, пластины, кабели и детали ракет по одному клику.',
        whyItMatters:
          'С автокрафтом создание сложных механизмов Tech Reborn и ракет Ad Astra занимает секунды вместо получаса кликов.',
        steps: [
          { id: 's-aa-1', label: 'Соберите Crafting CPU (минимум 1× Crafting Storage + 1× Crafting Co-Processing Unit)' },
          { id: 's-aa-2', label: 'Поставьте Pattern Provider вплотную к Molecular Assembler (для обычных крафтов) или к печке/машине' },
          { id: 's-aa-3', label: 'Запишите рецепты в Blank Pattern через ME Pattern Encoding Terminal' },
          { id: 's-aa-4', label: 'Закажите 64 процессора прямо из ME-терминала (клик СКМ или кнопка Craft) и наслаждайтесь' },
        ],
        keyItems: ['Crafting Storage', 'Pattern Provider', 'Molecular Assembler', 'Blank Pattern', 'Pattern Encoding Terminal'],
        nuances: [
          'На Fabric 1.21.1 нет мода AE2: Crafting Tree (он только на NeoForge/Forge). Если нужно визуальное дерево крафтов, замените REI на EMI (поддерживает ae2-fabricated нативно).',
          'Поставьте к Crafting Terminal шину импорта/экспорта или Acceleration Cards в Inscriber — процесс ускорится в разы.',
        ],
        prerequisites: ['q-tech-ae2-start'],
      },
      {
        id: 'q-tech-cc',
        chapterId: 'ch-tech',
        title: 'Компьютеры и датчики: CC: Tweaked, PeripheralWorks и Tom\'s Peripherals',
        mod: "CC: Tweaked · PeripheralWorks · Tom's Peripherals",
        difficulty: 'Продвинутый',
        category: 'Техно',
        summary:
          'Пишите Lua-скрипты для мониторинга энергии Powah/AE2, дисплеев состояния базы и черепашек-шахтёров.',
        whyItMatters:
          'Для любителей автоматизации это бесконечная песочница: от табло уровня энергии до умной защиты базы.',
        steps: [
          { id: 's-cc-1', label: 'Скрафтите Advanced Computer, Monitor и Wired Modem' },
          { id: 's-cc-2', label: 'Подключите модемом AE2/сундуки/энергоячейки через PeripheralWorks и Tom\'s Peripherals' },
          { id: 's-cc-3', label: 'Запустите простую Mining Turtle для автоматической проходки туннелей' },
        ],
        keyItems: ['Advanced Computer', 'Monitor', 'Mining Turtle', 'Wired Modem'],
        nuances: [
          'Чтобы черепашка (Turtle) могла копать, обязательно заправьте её углём командой `refuel all`.',
          'Компьютеры и мониторы работают на языке Lua — очень легко делать красивые экраны прямо на стене базы.',
        ],
        command: 'peripherals',
        prerequisites: ['q-tech-ae2-start'],
      },
      {
        id: 'q-tech-storage-links',
        chapterId: 'ch-tech',
        title: 'Беспроводная энергия Powah и диагностика TPS',
        mod: 'Powah · Spark',
        difficulty: 'Продвинутый',
        category: 'Техно',
        estimatedTime: '15 мин',
        summary:
          'Избавьтесь от длинных проводов с помощью Ender Cell и Player Transmitter и научитесь быстро искать источники лагов на базе.',
        whyItMatters:
          'Когда на базе одновременно работают AE2, Tech Reborn, реакторы и компьютеры CC: Tweaked, беспроводная сеть экономит часы прокладки кабелей.',
        steps: [
          { id: 's-sl-1', label: 'Скрафтите Ender Cell и вставьте внутрь несколько Energy Cell для расширения буфера энергии' },
          { id: 's-sl-2', label: 'Подключите Ender Gate к удалённым машинам, реакторам или Ad Astra — питание пойдёт без проводов' },
          { id: 's-sl-3', label: 'Соберите Player Transmitter с Binding Card (ПКМ по карте), чтобы автоматически заряжать реактивный ранец и инструменты в инвентаре' },
          { id: 's-sl-4', label: 'Запустите /spark tps и при просадках FPS/TPS — /spark profiler start --timeout 30' },
        ],
        keyItems: ['Ender Cell', 'Ender Gate', 'Player Transmitter', 'Binding Card'],
        nuances: [
          'Dimensional Binding Card позволяет заряжать ваш Jet Suit и электроинструменты даже в Незере, Энде и на Луне!',
          'Если AE2 или компьютеры CC: Tweaked начинают просаживать TPS, именно отчёт `/spark` точно покажет проблемный блок или сущность.',
        ],
        command: '/spark profiler start --timeout 30',
        prerequisites: ['q-tech-powah'],
      },
    ],
  },
  {
    id: 'ch-space',
    number: '07',
    title: 'Космос, полёты и финал',
    shortTitle: 'Космос и финал',
    subtitle: 'Ad Astra, Giselle Addon, ракеты, планеты и мастерство полёта',
    description:
      'Кульминация сборки: строим ракеты, скафандр и систему кислорода, вылетаем с Земли на Луну, Марс, Венеру, Меркурий и Глацио — и осваиваем реалистичную физику элитр и крюк-кошку.',
    stage: 'Этап 4 · Эндгейм',
    banner: '/src/assets/images/realm_tech_space_1797679056494.jpg',
    mainMods: [
      'Ad Astra',
      'Ad Astra: Giselle Addon',
      'Do a Barrel Roll',
      "Toffy's Hooks",
    ],
    quests: [
      {
        id: 'q-sp-rocket1',
        chapterId: 'ch-space',
        title: 'Подготовка к первому пуску: Ad Astra и ракета Tier 1',
        mod: 'Ad Astra · Ad Astra: Giselle Addon',
        difficulty: 'Продвинутый',
        category: 'Космос',
        summary:
          'Переработайте сталь и топливо, скрафтите скафандр, заполните его кислородом и соберите первую ракету на Луну.',
        whyItMatters:
          'Без скафандра и кислорода вы задохнётесь за секунды, а без топлива обратно с Луны улететь не выйдет.',
        steps: [
          { id: 's-sp-1', label: 'Добудьте Oil (нефть) и перегоните её в Fuel (топливо) через Fuel Refinery' },
          { id: 's-sp-2', label: 'Скрафтите Compressor, Coal Generator и NASA Workbench' },
          { id: 's-sp-3', label: 'Сделайте полный Space Suit (4 части) и зарядите нагрудник кислородом в Oxygen Loader' },
          { id: 's-sp-4', label: 'Соберите Tier 1 Rocket, Launch Pad (площадка 3×3) и заправьте ракету 3 вёдрами топлива' },
        ],
        keyItems: ['NASA Workbench', 'Fuel Refinery', 'Oxygen Loader', 'Space Suit', 'Tier 1 Rocket', 'Launch Pad'],
        nuances: [
          'ОБЯЗАТЕЛЬНО возьмите с собой в посадку: запасной Launch Pad, ещё 3 ведра топлива, 1 кислородный бак, факелы/кислородный дистрибьютор и **Waystone**!',
          'Если поставите на Луне Waystone — сможете летать домой и обратно за опыт в любой момент.',
          'Ad Astra: Giselle Addon добавляет удобные улучшения для скафандра (например, защита от радиации/жары/холода на зачарованиях).',
        ],
        warning: 'Проверьте, что топливо залито прямо внутрь ракеты (Shift + ПКМ по ракете → слот бака).',
        prerequisites: ['q-tech-powah'],
      },
      {
        id: 'q-sp-moon',
        chapterId: 'ch-space',
        title: 'Луна, орбитальная станция и руда Desh',
        mod: 'Ad Astra',
        difficulty: 'Продвинутый',
        category: 'Космос',
        summary:
          'Высадитесь на Луну в низкой гравитации, добудьте Desh и откройте дорогу на Марс.',
        whyItMatters:
          'Desh нужен для ракеты Tier 2, ровера и кислородной базы (Oxygen Distributor).',
        steps: [
          { id: 's-mn-1', label: 'Запустите ракету (пробел), держите курс и мягко приземлитесь в посадочном модуле (пробел тормозит!)' },
          { id: 's-mn-2', label: 'Поставьте Oxygen Distributor и Solar Panels, если планируете строить лунную базу' },
          { id: 's-mn-3', label: 'Найдите под поверхностью лунные шахты и добудьте руду Desh' },
          { id: 's-mn-4', label: 'Скрафтите Tier 2 Rocket (и по желанию Rover для быстрой езды по кратерам)' },
        ],
        keyItems: ['Desh Ore / Ingot', 'Oxygen Distributor', 'Space Rover', 'Tier 2 Rocket', 'Space Station'],
        nuances: [
          'При посадке НЕ отпускайте пробел слишком поздно — посадочный модуль взорвётся, если скорость снижения будет высокой.',
          'Обычный огонь и вода на безвоздушных планетах ведут себя иначе: факелы гаснут, берите фонари/светящийся камень!',
        ],
        prerequisites: ['q-sp-rocket1'],
      },
      {
        id: 'q-sp-planets',
        chapterId: 'ch-space',
        title: 'Марс, Венера, Меркурий и Глацио (Tier 2 → Tier 4)',
        mod: 'Ad Astra',
        difficulty: 'Эндгейм',
        category: 'Космос',
        summary:
          'Последовательно покорите все планеты солнечной системы и выйдите за её пределы в систему Proxima Centauri (Glacio).',
        whyItMatters:
          'Каждая планета открывает уникальный материал: Ostrum → Calorite → Ice Shard/Glacio и новые виды космических скафандров.',
        steps: [
          { id: 's-plx-1', label: 'Марс (Tier 2): добудьте Ostrum, улучшите скафандр до Netherite Space Suit' },
          { id: 's-plx-2', label: 'Венера и Меркурий (Tier 3): выживите в экстремальной жаре/кислотных дождях и соберите Calorite' },
          { id: 's-plx-3', label: 'Скрафтите финальную Tier 4 Rocket и Jet Suit (космический скафандр с реактивным ранцем!)' },
          { id: 's-plx-4', label: 'Улетите на ледяную планету Glacio (единственная планета с естественным кислородом) и соберите коллекцию трофеев' },
        ],
        keyItems: ['Ostrum (Марс)', 'Calorite (Венера/Меркурий)', 'Netherite Space Suit', 'Jet Suit', 'Tier 4 Rocket'],
        nuances: [
          'На Меркурии обычного Space Suit не хватает — температура сожжёт вас! Нужен Netherite Space Suit или Jet Suit.',
          'На Glacio можно дышать без скафандра — идеальное место для финальной космической мегабазы.',
        ],
        prerequisites: ['q-sp-moon'],
      },
      {
        id: 'q-sp-flight',
        chapterId: 'ch-space',
        title: 'Небесная акробатика: Do a Barrel Roll и Toffy\'s Hooks',
        mod: "Do a Barrel Roll · Toffy's Hooks",
        difficulty: 'Средний',
        category: 'Комфорт',
        summary:
          'Освойте полноценное управление элитрами с кренами и бочками и крюк-кошку для вертикальных данжей.',
        whyItMatters:
          'Эти два мода превращают перемещение по Paradise Lost, BetterEnd и гигантским замкам When Dungeons Arise в чистый кайф.',
        steps: [
          { id: 's-fl-1', label: 'Скрафтите крюк-кошку из Toffy\'s Hooks и испытайте её на скалах или в пещерах' },
          { id: 's-fl-2', label: 'Надев элитры (или Soul Elytra), попробуйте новые повороты/крен Do a Barrel Roll' },
          { id: 's-fl-3', label: 'Если укачивает или неудобно — подкрутите чувствительность и режим тангажа в настройках Mod Menu → Do a Barrel Roll' },
        ],
        keyItems: ['Элитры / Soul Elytra', "Toffy's Hook", 'Фейерверки'],
        nuances: [
          'В сочетании с `Camera Overhaul` (если добавите) и `Do a Barrel Roll` полёты ощущаются почти как авиасимулятор.',
          'Крюк-кошка спасает от падения в пропасть в Энде и Paradise Lost — держите её на удобном слоте хотбара.',
        ],
        prerequisites: ['q-exp-dragon'],
      },
      {
        id: 'q-sp-finale',
        chapterId: 'ch-space',
        title: 'Финальный чек-лист мастера сборки',
        mod: 'Вся сборка 1.21.1 Fabric',
        difficulty: 'Эндгейм',
        category: 'Космос',
        summary:
          'Подведите итог прохождения: закрыты измерения, побеждены все боссы, работает AE2-база и покорена последняя планета.',
        whyItMatters:
          'Крупные сборки часто забрасывают на середине. Этот финал даёт чёткую цель и чувство завершённости.',
        steps: [
          { id: 's-fin-1', label: 'Все ключевые боссы повержены (True Ending Dragon, BOMD 4/4, Twilight Forest 8/8, Eternal Starlight)' },
          { id: 's-fin-2', label: 'ME-сеть AE2 полностью обеспечивает автокрафт, питается от бесконечной энергии Powah/Tech Reborn' },
          { id: 's-fin-3', label: 'Пройдены все планеты Ad Astra включая Glacio и собрана база-музей трофеев' },
        ],
        keyItems: ['Трофеи боссов', 'Jet Suit', 'Топовый билд Tiered More'],
        nuances: [
          'Хотите усложнить финал? Попробуйте собрать все 16 глаз End Remastered вместо 12 и забить журнал рыбалки Tide.',
        ],
        rewardGoal: 'Полное прохождение сборки Minecraft 1.21.1 Fabric!',
        prerequisites: ['q-sp-planets', 'q-rlm-bomd', 'q-tech-ae2-auto'],
      },
      {
        id: 'q-sp-glacio-base',
        chapterId: 'ch-space',
        title: 'Постоянная колония на Glacio и логистика с Землёй',
        mod: 'Ad Astra · Waystones · AE2 · Powah',
        difficulty: 'Эндгейм',
        category: 'Космос',
        estimatedTime: '25 мин',
        summary:
          'Обустройте финальную жилую базу на ледяной планете с естественной атмосферой и свяжите её со складом на Земле.',
        whyItMatters:
          'Glacio — единственная планета Ad Astra, где можно свободно дышать без скафандра, и идеальное место для музея трофеев и добычи Ice Shard.',
        steps: [
          { id: 's-gl-1', label: 'Привезите на Glacio Waystone, запас блоков для купола и зарядный терминал (Ender Gate Powah)' },
          { id: 's-gl-2', label: 'Постройте герметичный аванпост (и по желанию Oxygen Distributor для декора/тепла) и отметьте его на JourneyMap' },
          { id: 's-gl-3', label: 'Проложите беспроводную связь с основной базой (Waystone или Quantum Bridge AE2)' },
          { id: 's-gl-4', label: 'Добудьте залежи Ice Shard для массового производства Cryo Fuel и оформите зал с трофеями боссов' },
        ],
        keyItems: ['Waystone', 'Ice Shard', 'Cryo Fuel', 'Quantum Ring / Ender Gate'],
        nuances: [
          'На Glacio встречаются богатые залежи почти всех руд — при наличии молота с Fortune III отсюда удобно снабжать автокрафт AE2.',
          'Если играете с несколькими друзьями, поставьте общий Sharestone разных цветов для Земной базы, космопорта и Глацио.',
        ],
        tip: 'Попробуйте привезти на Glacio уютную мебель Cozy Home и картину из Too Many Paintings — получится эффектная научная станция.',
        prerequisites: ['q-sp-planets'],
      },
    ],
  },
];
