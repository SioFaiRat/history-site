// Hero (Герой): id, name, birthPlace, rank, awardDate, biography, cityId, branch, photoUrl
export const heroes = [
  // --- Брестская крепость ---
  {
    id: 'goloshechkin',
    name: 'Александр Матвеевич Голощёкин',
    birthPlace: 'ст. Кирсановская, Тамбовская губ.',
    rank: 'полковник',
    awardDate: '1965-05-08',
    branch: 'Сухопутные войска',
    cityId: 'brest',
    biography: 'Один из руководителей обороны Брестской крепости, комиссар 44-го стрелкового полка.',
    photoUrl: '/images/geroi/Goloshhekin_3.jpg',
  },
  {
    id: 'kizhevatov',
    name: 'Гавриил Михайлович Кижеватов',
    birthPlace: 'с. Верхняя Пайра, Пензенская обл.',
    rank: 'старший лейтенант',
    awardDate: '1965-05-08',
    branch: 'Пограничные войска',
    cityId: 'brest',
    biography: 'Помощник начальника 9-й пограничной заставы, один из организаторов обороны Северного форта. Умер от ран в плену в 1942 году.',
    photoUrl: '/images/geroi/kigevatov.jpg',
  },
  {
    id: 'emelyanov',
    name: 'Пётр Михайлович Емельянов',
    birthPlace: 'г. Керчь',
    rank: 'старшина',
    awardDate: '1975-05-06',
    branch: 'ВМФ',
    cityId: 'brest',
    biography: 'Начальник химической службы Брестской крепости, организатор подполья в лагере военнопленных. Расстрелян в феврале 1945 года.',
    photoUrl: '/images/geroi/emilianov.jpg',
  },

  // --- Сталинград (Волгоград) ---
  {
    id: 'chuykov',
    name: 'Василий Иванович Чуйков',
    birthPlace: 'д. Серебряковые Сидоры, Тульская губ.',
    rank: 'генерал-лейтенант',
    awardDate: '1942-11-19',
    branch: 'Сухопутные войска',
    cityId: 'volgograd',
    biography: 'Командующий 62-й армией в Сталинграде. Под его началом армия удержала город в боях за каждую улицу и дом.',
    photoUrl: '/images/geroi/chuikov.jpg',
  },
  {
    id: 'pavlov',
    name: 'Яков Фёдорович Павлов',
    birthPlace: 'д. Новинки, Ивановская обл.',
    rank: 'старший сержант',
    awardDate: '1942-02-27',
    branch: 'Сухопутные войска',
    cityId: 'volgograd',
    biography: 'Командир отделения, руководитель обороны «Дома Павлова», державшегося 58 дней.',
    photoUrl: '/images/geroi/pavlov.jpg',
  },

  // --- Новороссийск ---
  {
    id: 'maresyev',
    name: 'Алексей Петрович Маресьев',
    birthPlace: 'г. Каменск, Свердловская обл.',
    rank: 'майор',
    awardDate: '1943-08-24',
    branch: 'ВВС',
    cityId: 'novorossiysk',
    biography: 'Лётчик-истребитель, продолжал летать после ампутации обеих ног. Совершил новые воздушные победы над Кубанью и Новороссийском.',
    photoUrl: '/images/geroi/maresiev.jpg',
  },
  {
    id: 'tsvetochkov',
    name: 'Пётр Васильевич Цветочков',
    birthPlace: 'г. Новороссийск',
    rank: 'капитан',
    awardDate: '1943-05-20',
    branch: 'Морская пехота',
    cityId: 'novorossiysk',
    biography: 'Командир роты морской пехоты, участник высадки и удержания плацдарма «Малая земля». Погиб в бою.',
    photoUrl: '/images/geroi/cvetochkov.jpg',
  },

  // --- Севастополь ---
  {
    id: 'govorov',
    name: 'Леонид Александрович Горовец',
    birthPlace: 'ст. Новоминская, Кубань',
    rank: 'лейтенант',
    awardDate: '1943-04-17',
    branch: 'ВВС',
    cityId: 'sevastopol',
    biography: 'Лётчик 5-го гвардейского истребительного авиаполка, совершил таран вражеского бомбардировщика в последнем бою 28 июня 1943 года.',
    photoUrl: '/images/geroi/gorovec.jpg',
  },
  {
    id: 'ostriakov',
    name: 'Николай Андреевич Остряков',
    birthPlace: 'с. Борисовка, Запорожская обл.',
    rank: 'генерал-майор',
    awardDate: '1942-06-28',
    branch: 'Сухопутные войска',
    cityId: 'sevastopol',
    biography: 'Командир 25-й стрелковой Чапаевской дивизии, один из руководителей обороны Севастополя в 1941–1942 годах.',
    photoUrl: '/images/geroi/ostriakov.webp',
  },

  // --- Москва ---
  {
    id: 'panfilov',
    name: 'Иван Васильевич Панфилов',
    birthPlace: 'д. Чаево (ныне с. Панфилово), Новосибирская обл.',
    rank: 'генерал-майор',
    awardDate: '1942-01-12',
    branch: 'Сухопутные войска',
    cityId: 'moscow',
    biography: 'Командир 316-й (8-й гвардейской) стрелковой дивизии, отличившейся на Можайской линии обороны.',
    photoUrl: '/images/geroi/panfilov.jpg',
  },
  {
    id: 'dovator',
    name: 'Лев Михайлович Доватор',
    birthPlace: 'д. Почепино, Псковская губ.',
    rank: 'генерал-майор',
    awardDate: '1942-04-15',
    branch: 'Кавалерия',
    cityId: 'moscow',
    biography: 'Командир 2-го гвардейского кавалерийского корпуса, действовавшего в рейдах во время битвы за Москву. Погиб в бою.',
    photoUrl: '/images/geroi/dovator.jpg',
  },

  // --- Ленинград ---
  {
    id: 'beloborodov',
    name: 'Афанасий Павлантьевич Белобородов',
    birthPlace: 'д. Баканур, Марийская АССР',
    rank: 'генерал-лейтенант',
    awardDate: '1944-07-22',
    branch: 'Сухопутные войска',
    cityId: 'leningrad',
    biography: 'Командир стрелкового корпуса в обороне и прорыве блокады Ленинграда, отличился в операции «Искра».',
    photoUrl: '/images/geroi/beloborodov.webp',
  },

  // --- Тула ---
  {
    id: 'belov-pavel',
    name: 'Белов Павел Алексеевич',
    birthPlace: 'д. Копыти, Смоленская губ.',
    rank: 'генерал-лейтенант',
    awardDate: '1945-05-29',
    branch: 'Сухопутные войска',
    cityId: 'tula',
    biography: 'Командующий 50-й армией, оборонявшей Тулу в 1941 году.',
    photoUrl: '/images/geroi/belov.webp',
  },

  // --- Смоленск ---
  {
    id: 'yegorov-mikhail',
    name: 'Егоров Михаил Алексеевич',
    birthPlace: 'д. Береза, Смоленская обл.',
    rank: 'младший сержант',
    awardDate: '1945-11-20',
    branch: 'Сухопутные войска',
    cityId: 'smolensk',
    biography: 'Вместе с М. А. Кантарией водрузил Знамя Победы над Рейхстагом 1 мая 1945 года.',
    photoUrl: '/images/geroi/egorov.webp',
  },

  // --- Мурманск ---
  {
    id: 'safonov-boris',
    name: 'Сафонов Борис Феоктистович',
    birthPlace: 'с. Синявино, Тульская губ.',
    rank: 'подполковник, дважды Герой Советского Союза',
    awardDate: '1941-07-10',
    branch: 'ВВС',
    cityId: 'murmansk',
    biography: 'Лётчик-ас Северного флота, первый дважды Герой Советского Союза в Великой Отечественной войне.',
    photoUrl: '/images/geroi/safonov.jpg',
  },

  // --- Керчь ---
  {
    id: 'gladkov-ivan',
    name: 'Гладков Иван Андреевич',
    birthPlace: 'г. Керчь',
    rank: 'старший сержант',
    awardDate: '1944-04-16',
    branch: 'Сухопутные войска',
    cityId: 'kerch',
    biography: 'Участник Керченско-Феодосийского десанта.',
    photoUrl: '/images/geroi/gladkov.jpg',
  },

  // --- Киев ---
  {
    id: 'kozhedub-ivan',
    name: 'Кожедуб Иван Никитович',
    birthPlace: 'с. Ображиевка, Сумская обл.',
    rank: 'маршал авиации, трижды Герой Советского Союза',
    awardDate: '1944-02-04',
    branch: 'ВВС',
    cityId: 'kiev',
    biography: 'Самый результативный лётчик-ас союзников, 64 сбитых самолёта противника.',
    photoUrl: '/images/geroi/kozhedub.jpg',
  },

  // --- Одесса ---
  {
    id: 'lyudnikov-ivan',
    name: 'Людников Иван Ильич',
    birthPlace: 'г. Одесса',
    rank: 'генерал-полковник',
    awardDate: '1945-04-19',
    branch: 'Сухопутные войска',
    cityId: 'odessa',
    biography: 'Уроженец Одессы, командир стрелкового корпуса.',
    photoUrl: '/images/geroi/ludnikov.webp',
  },

  // --- Минск ---
  {
    id: 'belsky-iosif',
    name: 'Бельский Иосиф Александрович',
    birthPlace: 'д. Лошица (ныне в черте г. Минска)',
    rank: 'полковник',
    awardDate: '1944-08-15',
    branch: 'Партизанское движение',
    cityId: 'minsk',
    biography: 'Секретарь Минского подпольного обкома КП(б)Б, командир партизанского соединения Минской и Полесской областей.',
    source: 'warheroes.ru (id=4449)',
    photoUrl: '/images/geroi/belskii.webp',
  },
  {
    id: 'tomilovsky-georgy',
    name: 'Томиловский Георгий Сергеевич',
    birthPlace: 'г. Минск',
    rank: 'полковник',
    awardDate: '1943-10-16',
    branch: 'Сухопутные войска',
    cityId: 'minsk',
    biography: 'Командир 151-го стрелкового полка. Отличился в Курской битве и при форсировании Днепра.',
    source: 'warheroes.ru (id=8322)',
    photoUrl: '/images/geroi/tomilowskii.webp',
  },
];

export const getHeroesByCity = (cityId) => heroes.filter((h) => h.cityId === cityId);
