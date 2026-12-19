import type { QuestKeybind } from '../types/quest';

export interface QuestExtraDetail {
  estimatedTime?: string;
  recipeChain?: string[];
  commonMistakes?: string[];
  keybinds?: QuestKeybind[];
}

export const QUEST_EXTRAS: Record<string, QuestExtraDetail> = {
  // Chapter 01 — Start & Base
  'q-start-setup': {
    estimatedTime: '10 мин',
    keybinds: [
      { key: 'J', action: 'Карта JourneyMap' },
      { key: 'B', action: 'Рюкзак Traveler\'s' },
      { key: 'C / Z', action: 'Зум Zoomify' },
      { key: 'R / U', action: 'Рецепт / применение (REI)' },
    ],
    commonMistakes: [
      'Оставить B сразу и на путевые точки JourneyMap, и на рюкзак — рюкзак не будет открываться.',
      'Игнорировать Mod Menu и потом весь вечер искать, какой мод даёт сильное эхо или плавный чат.',
    ],
  },
  'q-start-tree': {
    estimatedTime: '15 мин',
    recipeChain: ['Дерево (FallingTree)', 'Каменный молот 3×3', 'Железный молот', 'Алмазный молот с Починкой'],
    keybinds: [
      { key: 'Shift + ЛКМ', action: 'Срубить 1 блок бревна без валки всего дерева' },
      { key: 'ЛКМ (молот)', action: 'Копать тоннель 3×3' },
    ],
    commonMistakes: [
      'Срубить гигантскую секвойю деревянным топором — прочность улетает мгновенно, лучше сразу каменный/железный.',
      'Случайно снести стену собственного деревянного дома, забыв зажать Shift.',
    ],
  },
  'q-start-backpack': {
    estimatedTime: '20 мин',
    recipeChain: ['Кожа + 2 бака + сундук', 'Traveler\'s Backpack', 'Copper → Iron → Gold → Diamond', 'Netherite Tier'],
    keybinds: [
      { key: 'B', action: 'Открыть надетый рюкзак' },
      { key: 'Shift + клик', action: 'Быстрый перенос лута в рюкзак' },
    ],
    commonMistakes: [
      'Держать второй рюкзак в инвентаре вместо слота спины Accessories/Trinkets.',
      'После смерти забыть открыть надгробие YAGM и бегать без лучших вещей.',
    ],
  },
  'q-start-waystones': {
    estimatedTime: '15 мин',
    recipeChain: ['Эндер-жемчуг + аметист + изумруд', 'Warp Stone', 'Камень пути (Waystone)', 'Сеть телепортов между мирами'],
    commonMistakes: [
      'Забыть активировать найденный Waystone ПКМ — он не появится в списке телепортации.',
      'Поставить Waystone в Аду без булыжникового бункера — гаст взорвёт пол вокруг него.',
    ],
  },
  'q-start-inventory': {
    estimatedTime: '10 мин',
    keybinds: [
      { key: 'Кнопки у сетки', action: 'Сортировка сундука и игрока (IPN)' },
    ],
    commonMistakes: [
      'Не закрепить любимые слоты (оружие/еда/факелы) в IPN — сортировка перетасует хотбар.',
    ],
  },
  'q-start-enchanting': {
    estimatedTime: '30 мин',
    recipeChain: ['Обсидиан + книга + изумруд', 'Enchanting Infuser', '15 книжных полок вокруг', 'Выбор точных чар вручную'],
    commonMistakes: [
      'Пытаться чарить на ванильном столе и тратить уровни на случайный мусор, хотя Enchanting Infuser уже доступен.',
      'Забыть поставить книжные полки в радиусе 1 блока от стола — высшие уровни чар не откроются.',
    ],
  },
  'q-start-villagers': {
    estimatedTime: '25 мин',
    commonMistakes: [
      'Не защитить деревню забором и факелами — налёты Illager Invasion могут вырезать торговцев раньше времени.',
    ],
  },

  // Chapter 02 — Cozy & Food
  'q-cozy-fd': {
    estimatedTime: '25 мин',
    recipeChain: ['Разделочная доска + нож', 'Сковорода / Кастрюля (Cooking Pot)', 'Сытный обед (Comfort + Nourishment)', 'Еда на боссов'],
    commonMistakes: [
      'Есть только жареное мясо, теряя бесплатную постоянную регенерацию от баффа Nourishment.',
    ],
  },
  'q-cozy-vinery': {
    estimatedTime: '20 мин',
    recipeChain: ['Саженцы винограда', 'Пресс (Grapevine Pot)', 'Бочка выдержки (Aging Barrel)', 'Бутылка с баффами'],
    commonMistakes: [
      'Выпивать молодое вино вместо выдержанного — бочка значительно усиливает и продлевает эффект.',
    ],
  },
  'q-cozy-tide': {
    estimatedTime: '20 мин',
    recipeChain: ['Базовая удочка', 'Angler\'s Workbench', 'Улучшенные лески/поплавки', 'Лавовая и глубоководная рыбалка'],
  },
  'q-cozy-pets': {
    estimatedTime: '15 мин',
    commonMistakes: [
      'Брать любимого питомца на арену к боссам BOMD или Ur-Ghast — лучше оставлять дома у камина.',
    ],
  },
  'q-cozy-home': {
    estimatedTime: '30 мин',
    commonMistakes: [
      'Строить деревянную крышу рядом с открытым огнём/лавой — при желании отключите распространение огня командой /gamerule doFireTick false.',
    ],
  },

  // Chapter 03 — RPG & Combat
  'q-rpg-combat': {
    estimatedTime: '15 мин',
    keybinds: [
      { key: 'ЛКМ (удержание)', action: 'Серия комбо Better Combat' },
      { key: 'E → панель статов', action: "Kev's Attributes Panel" },
    ],
    commonMistakes: [
      'Спамить клики как в старой боёвке 1.8 вместо удержания ЛКМ для плавной серии комбо.',
    ],
  },
  'q-rpg-tiered': {
    estimatedTime: '25 мин',
    recipeChain: ['Кузнечный стол перековки', 'Сырьё предмета (железо/алмаз/слиток)', 'Перековка аффикса Tiered More', 'Проверка прироста в Equipment Compare'],
    commonMistakes: [
      'Выбрасывать «простую» броню, не проверив её цвет рамки (Item Borders) и аффикс — синяя/фиолетовая вещь сильнее ванильного незерита.',
    ],
  },
  'q-rpg-accessories': {
    estimatedTime: '20 мин',
    commonMistakes: [
      'Играть без Accessories Compatibility Layer — часть слотов колец и амулетов просто пропадает или не даёт статы.',
    ],
  },
  'q-rpg-spell': {
    estimatedTime: '30 мин',
    recipeChain: ['Стол переплёта (Spell Binding Table)', 'Книга заклинаний (Spell Book)', 'Посох/Жезл + Руны', 'Прокачка Spell Power на броне'],
    keybinds: [
      { key: 'R / G / X', action: 'Применение активных заклинаний (переназначьте от REI)' },
    ],
    commonMistakes: [
      'Набрать заклинания, но забыть руны в рюкзаке/инвентаре — большинство кастов расходуют руны.',
    ],
  },
  'q-rpg-weapons': {
    estimatedTime: '25 мин',
    commonMistakes: [
      'Брать двуручный тяжёлый клинок в тесные коридоры без отхода — его удары задевают стены и медленно замахиваются.',
    ],
  },
  'q-rpg-alloys': {
    estimatedTime: '35 мин',
    recipeChain: ['Кирпичи кузницы', 'Контроллер Alloy Forgery (Tier 1)', 'Полости под топливо и слитки', 'Улучшение до Tier 2/3 (чёрный камень / эндер-кирпич)'],
    commonMistakes: [
      'Неправильно выложить внутреннюю полость мультиблока — всегда проверяйте схему постройки в книге/REI.',
    ],
  },
  'q-rpg-endgear': {
    estimatedTime: '45 мин',
    recipeChain: ['Руды Mythic Metals / Gobber', 'Сплавы в Alloy Forgery', 'Броня + перековка Tiered More', 'Чары через Enchanting Infuser'],
    commonMistakes: [
      'Сразу идти на эндгейм-боссов в обычном алмазе — в этой сборке рассчитано на Mythic Metals/Gobber + баффы еды.',
    ],
  },

  // Chapter 04 — Explore, Nether & End
  'q-exp-biomes': {
    estimatedTime: '20 мин',
    commonMistakes: [
      'Не отключить генерацию биомов BYG в Незере и Энде — могут появиться резкие стыки с BetterNether и BetterEnd.',
    ],
  },
  'q-exp-dungeons': {
    estimatedTime: '40 мин',
    commonMistakes: [
      'Штурмовать воздушный корабль When Dungeons Arise без щита, лука и факелов — спавнеры на палубах задавят числом.',
    ],
  },
  'q-exp-nether': {
    estimatedTime: '35 мин',
    recipeChain: ['Hopo Ruined Portal', 'Waystone у портала в Аду', 'Добыча Cincinnasite и Nether Ruby', 'Крепость YUNG\'s → Nether Eye'],
    commonMistakes: [
      'Не брать золотой элемент брони при походе к бастионам пиглинов за Cursed Eye.',
    ],
  },
  'q-exp-endrem': {
    estimatedTime: '2–3 ч (сквозной)',
    recipeChain: ['6 лёгких глаз (корабль, иглу, шахта, пирамида, храм, торговец)', '3 боевых глаза (аванпост, монумент, Иссушитель)', '3 крафт/Ад (крепость, бастион, Witch/Undead/Exotic)', '12 уникальных глаз → Портал в Энд'],
    commonMistakes: [
      'Собрать два одинаковых Ока и удивиться, что второе не вставляется в рамку — нужны 12 РАЗНЫХ видов.',
      'Сделать ставку на ванильные Очи Эндера — в крепости End Remastered они не активируют портал.',
    ],
  },
  'q-exp-dragon': {
    estimatedTime: '25 мин',
    commonMistakes: [
      'Забыть зелья Slow Falling (Плавное падение) — обновлённый Дракон True Ending часто подбрасывает в воздух.',
    ],
  },

  // Chapter 05 — Realms & Bosses
  'q-rlm-bomd': {
    estimatedTime: '1.5 ч',
    recipeChain: ['Soul Star → Night Lich', 'Void Lily → Void Blossom', 'Незер-куб → Nether Gauntlet', 'Энд-башня → Obsidilith'],
    commonMistakes: [
      'Бить Void Blossom, не сломав лечащие цветы-кристаллы по краям арены.',
    ],
  },
  'q-rlm-twilight': {
    estimatedTime: '3 ч',
    recipeChain: ['1. Naga', '2. Lich', '3. Minoshroom (+ съесть Meef Stroganoff!)', '4. Hydra', '5. Knight Phantom', '6. Ur-Ghast', '7. Alpha Yeti', '8. Snow Queen'],
    commonMistakes: [
      'Нарушить строгий порядок 1→8 — в заблокированном биоме вас накроют слепота, огонь или кислотный дождь.',
      'Забыть съесть Meef Stroganoff после Minoshroom перед походом к Гидре.',
    ],
  },
  'q-rlm-deeper': {
    estimatedTime: '45 мин',
    recipeChain: ['Убить Warden → Heart of the Deep', 'Зажечь рамку в Древнем городе', 'Войти в измерение Otherside', 'Добыть Reinforced Echo и лут'],
    commonMistakes: [
      'Идти в Otherside без Warden Helmet/щитов — местная тьма и усиленные скалк-мобы быстро накладывают эффекты.',
    ],
  },
  'q-rlm-starlight': {
    estimatedTime: '1 ч',
    recipeChain: ['Найти крепость Gatekeeper', 'Победить Gatekeeper → Orb of Prophecy', 'Активировать звёздный портал', 'Starlight Golem → Lunar Monstrosity'],
  },
  'q-rlm-paradise': {
    estimatedTime: '45 мин',
    commonMistakes: [
      'Сорваться вниз с небесных островов без запаса воды, Slow Falling или крюк-кошки Toffy\'s Hooks.',
    ],
  },
  'q-rlm-afterdark': {
    estimatedTime: '35 мин',
    commonMistakes: [
      'Спуститься в Afterdark без факелов и динамического света LambDynamicLights — там абсолютная подземная темень.',
    ],
  },

  // Chapter 06 — Tech & AE2
  'q-tech-powah': {
    estimatedTime: '45 мин',
    recipeChain: ['Uraninite + Dielectric Paste', 'Furnator / Magmator', 'Thermo Generator (над лавой/водой)', 'Ender Cell + Player Transmitter (беспроводная зарядка)'],
    commonMistakes: [
      'Сразу тянуть длинные кабели во все комнаты вместо пары Ender Cell + Ender Gate для беспроводной передачи энергии.',
      'Оставить Thermo Generator без источника воды — он остановится или перегреется.',
    ],
  },
  'q-tech-reborn': {
    estimatedTime: '1 ч',
    recipeChain: ['Extractor (резина)', 'Basic Machine Frame', 'Grinder + Electric Furnace', 'Industrial Blast Furnace (продвинутые слитки)'],
    commonMistakes: [
      'Перепутать вольтаж машин и подключить высоковольтный кабель к низковольтному прибору.',
    ],
  },
  'q-tech-ae2-start': {
    estimatedTime: '1 ч',
    recipeChain: ['Метеорит → 4 пресса (Inscriber)', 'Certus Quartz + Fluix Crystals', 'Energy Acceptor + ME Drive + 1k/4k/16k Cell', 'ME Crafting Terminal'],
    keybinds: [
      { key: 'Shift + Клик', action: 'Переложить стак / авторецепт из REI/EMI в терминал' },
    ],
    commonMistakes: [
      'Уложить 100 разных мечей с разными чарами в одну 1k-ячейку — лимит 63 ТИПА предметов мгновенно забьёт её!',
      'Подключить больше 8 устройств к одному кабелю без ME Controller (каналы исчерпаются).',
    ],
  },
  'q-tech-ae2-auto': {
    estimatedTime: '1 ч',
    recipeChain: ['Crafting CPU (Storage + Co-Processor)', 'Pattern Encoding Terminal', 'Pattern Provider → Molecular Assembler', 'Автокрафт слитков, процессоров и ракет'],
    commonMistakes: [
      'Поставить Pattern Provider рядом с печью, но забыть настроить вход/выход сторон на самой печи.',
    ],
  },
  'q-tech-cc': {
    estimatedTime: '40 мин',
    commonMistakes: [
      'Забыть назвать программу startup.lua — при перезагрузке чанка компьютер сам не запустит скрипт.',
    ],
  },

  // Chapter 07 — Space & Finale
  'q-sp-rocket1': {
    estimatedTime: '1 ч',
    recipeChain: ['Steel Ingot + Compressor → Plates', 'NASA Workbench', 'Fuel Refinery (топливо из нефти)', 'Oxygen Loader + Space Suit + Tier 1 Rocket'],
    commonMistakes: [
      'Заправить ракету не до конца или забыть 3 ведра топлива и Launch Pad для возврата с Луны.',
      'Взлететь без баллона с кислородом внутри скафандра.',
    ],
  },
  'q-sp-moon': {
    estimatedTime: '45 мин',
    recipeChain: ['Посадка (удерживай Space!)', 'Сразу поставить Waystone', 'Добыть Desh Ore в шахтах', 'Крафт Tier 2 Rocket'],
    keybinds: [
      { key: 'Space (при посадке)', action: 'Тормозить посадочный модуль перед землёй' },
    ],
    commonMistakes: [
      'Не жать Space при посадке — посадочный модуль разобьётся при ударе о поверхность Луны.',
    ],
  },
  'q-sp-planets': {
    estimatedTime: '2 ч',
    recipeChain: ['Mars → Ostrum Ore (Tier 2)', 'Netherite Space Suit (защита от жары/кислоты)', 'Venus → Calorite Ore (Tier 3)', 'Glacio → Tier 4 Rocket (есть воздух!)'],
    commonMistakes: [
      'Лететь на Венеру или Меркурий в обычном белом скафандре — нужен Netherite Space Suit или Jet Suit!',
    ],
  },
  'q-sp-flight': {
    estimatedTime: '20 мин',
    keybinds: [
      { key: 'I', action: 'Включить/выключить Do a Barrel Roll' },
      { key: 'Space (в воздухе)', action: 'Ранец Jet Suit' },
    ],
    commonMistakes: [
      'Включать полную бочку-физику Do a Barrel Roll прямо внутри узкой арены босса Snow Queen или Ur-Ghast.',
    ],
  },
  'q-sp-finale': {
    estimatedTime: 'Финал',
    recipeChain: ['База с кислородом на Glacio', '16/16 боссов', '12/12 глаз End Remastered', 'ME-сеть + Jet Suit + топ-экипировка'],
  },
};
