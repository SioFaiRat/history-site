// Monument (Памятник): id, name, cityId, coordinates [lat, lng], description, photoUrl

// Реальные мемориалы городов-героев.

export const monuments = [

  // Волгоград (Сталинград)
  {
    id: 'mamayev-kurgan',
    name: 'Мемориальный комплекс «Мамаев курган» («Родина-мать зовёт!»)',
    cityId: 'volgograd',
    coordinates: [48.7415, 44.5386],
    description:
      'Главный мемориал Сталинградской битвы. Скульптура «Родина-мать зовёт!» (1967, В. Вучетич) — 85 м с мечом. Объект ЮНЕСКО-номинации, символ Победы.',
    photoUrl: '/images/monuments/stalingrad.jpg',
  },
  {
    id: 'volgograd-chekisty',
    name: 'Памятник сталинградским чекистам',
    cityId: 'volgograd',
    coordinates: [48.7440, 44.5360],
    description:
      'Памятник воинам-чекистам, защищавшим Сталинград в 1942 году. Открыт в 1975 году на площади Чекистов. Скульптурная композиция изображает бойцов НКВД в момент боя.',
    photoUrl: '/images/monuments/stalingrad2.webp',
  },

  // Брест
  {
    id: 'brest-fortress',
    name: 'Мемориальный комплекс «Брестская крепость-герой»',
    cityId: 'brest',
    coordinates: [52.0600, 23.6836],
    description:
      'Открыт в 1971 году на месте руин цитадели. Монумент «Жажда» (штык-колодец 100 т), обелиск «Штык-молния» высотой 100 метров.',
    photoUrl: '/images/monuments/brestskayakrepost.jpeg',
  },
  {
    id: 'brest-museum',
    name: 'Музей обороны Брестской крепости',
    cityId: 'brest',
    coordinates: [52.0620, 23.6850],
    description:
      'Музей открыт в 1956 году в здании бывшего инженерного управления крепости. Экспозиция рассказывает о первых днях войны и героической обороне гарнизона.',
    photoUrl: '/images/monuments/brest.jpg',
  },

  // Ленинград
  {
    id: 'piskaryovskoye',
    name: 'Пискарёвское мемориальное кладбище',
    cityId: 'leningrad',
    coordinates: [59.9994, 30.3725],
    description:
      'Место захоронения более 500 тысяч ленинградцев, погибших в блокаду, и воинов Невской заставы. Мемориальный ансамбль (1960) со статуей Матери-Родины.',
    photoUrl: '/images/monuments/leningrad.jpg',
  },
  {
    id: 'leningrad-obelisk',
    name: 'Обелиск «Городу-герою Ленинграду»',
    cityId: 'leningrad',
    coordinates: [59.9300, 30.3600],
    description:
      '36-метровый обелиск на площади Восстания, открытый в 1985 году. На стелах изображены основные этапы блокады и обороны города.',
    photoUrl: '/images/monuments/leningrad2.webp',
  },

  // Севастополь
  {
    id: 'sapyun',
    name: 'Сапун-гора — мемориал обороны Севастополя',
    cityId: 'sevastopol',
    coordinates: [44.5540, 33.6340],
    description:
      'Место самых ожесточённых боёв 1942 и 1944 годов. Панорама «Штурм Сапун-горы 7 мая 1944 года», Обелиск Славы, экспозиция под открытым небом.',
    photoUrl: '/images/monuments/sevastopol.jpg',
  },
  {
    id: 'sevastopol-shtyk-parus',
    name: 'Обелиск «Штык-парус»',
    cityId: 'sevastopol',
    coordinates: [44.6150, 33.5280],
    description:
      'Монумент на набережной Севастополя, символизирующий мужество защитников города. Открыт в 1960-х годах.',
    photoUrl: '/images/monuments/sevastopol2.webp',
  },

  // Минск
  {
    id: 'krepost-minsk',
    name: 'Мемориал жертвам Минского гетто («Яма»)',
    cityId: 'minsk',
    coordinates: [53.8980, 27.5640],
    description:
      'Мемориал жертвам Минского гетто — одного из крупнейших лагерей уничтожения на оккупированной территории СССР.',
    photoUrl: '/images/monuments/minsk.webp',
  },
  {
    id: 'minsk-masyukovshchina',
    name: 'Мемориальный комплекс «Масюковщина»',
    cityId: 'minsk',
    coordinates: [53.9200, 27.5800],
    description:
      'Мемориал на месте бывшего концлагеря Масюковщина, где погибли тысячи военнопленных и мирных жителей. Открыт в 1980-х годах.',
    photoUrl: '/images/monuments/minsk2.webp',
  },

  // Москва
  {
    id: 'kurgan-slavy-moscow',
    name: 'Поклонная гора и Музей Победы',
    cityId: 'moscow',
    coordinates: [55.7222, 37.5086],
    description:
      'Комплекс памяти Великой Отечественной войны (открыт 9 мая 1995 г.): Обелиск Победы (141,8 м — высота по годам войны), храм Георгия Победоносца, музей.',
    photoUrl: '/images/monuments/moscva2jpg.jpg',
  },
  {
    id: 'moscow-zhukov',
    name: 'Памятник маршалу Г.К. Жукову',
    cityId: 'moscow',
    coordinates: [55.7558, 37.6173],
    description:
      'Конная статуя маршала Жукова на Манежной площади, открытая в 1995 году к 50-летию Победы. Скульптор В. Клыков.',
    photoUrl: '/images/monuments/moscow2.webp',
  },

  // Смоленск
  {
    id: 'smolensk-kurgan-slavy',
    name: 'Курган Бессмертия',
    cityId: 'smolensk',
    coordinates: [54.7818, 32.0401],
    description: 'Мемориальный комплекс в честь воинов, погибших в боях за Смоленск. Открыт в 1969 году. Высота кургана — 12 метров.',
    photoUrl: '/images/monuments/smolensk.webp',
  },
  {
    id: 'smolensk-wall-memory',
    name: 'Стена Памяти',
    cityId: 'smolensk',
    coordinates: [54.7825, 32.0415],
    description: 'Мемориал с именами смолян, погибших в Великой Отечественной войне. Расположен в сквере Памяти Героев.',
    photoUrl: '/images/monuments/smolensk2.webp',
  },
  {
    id: 'smolensk-monument-liberators',
    name: 'Памятник освободителям Смоленска',
    cityId: 'smolensk',
    coordinates: [54.7810, 32.0390],
    description: 'Монумент в честь воинов 68-й армии, освободивших Смоленск 25 сентября 1943 года.',
    photoUrl: '/images/monuments/smolensk3.webp',
  },

  // Мурманск
  {
    id: 'murmansk-alyosha',
    name: 'Мемориал «Защитникам Советского Заполярья» (Алёша)',
    cityId: 'murmansk',
    coordinates: [68.9585, 33.0827],
    description: '42-метровая фигура солдата на сопке Зеленый Мыс. Открыт в 1974 году. Символ Мурманска.',
    photoUrl: '/images/monuments/murmansk.webp',
  },
  {
    id: 'murmansk-submarine',
    name: 'Памятник подводникам Северного флота',
    cityId: 'murmansk',
    coordinates: [68.9700, 33.0900],
    description: 'Мемориал в честь подводников, погибших в годы войны. Рубка подводной лодки С-56.',
    photoUrl: '/images/monuments/murmansk2.jpg',
  },

  // Тула
  {
    id: 'tula-monument-defenders',
    name: 'Памятник защитникам Тулы',
    cityId: 'tula',
    coordinates: [54.1961, 37.6182],
    description: 'Мемориал в честь туляков, оборонявших город в 1941 году. Открыт в 1968 году.',
    photoUrl: '/images/monuments/tula.jpg',
  },
  {
    id: 'tula-nebo',
    name: 'Мемориал «Защитникам неба Отечества»',
    cityId: 'tula',
    coordinates: [54.1961, 37.6182],
    description: 'Мемориал в честь лётчиков, защищавших небо Тулы в 1941 году. Открыт в 2010-х годах.',
    photoUrl: '/images/monuments/tula2.webp',
  },

  // Керчь
  {
    id: 'kerch-adjimushkay',
    name: 'Мемориал «Аджимушкайские каменоломни»',
    cityId: 'kerch',
    coordinates: [45.3562, 36.4674],
    description: 'Мемориал в честь защитников Аджимушкайских каменоломен, державших оборону с мая по октябрь 1942 года.',
    photoUrl: '/images/monuments/kerch.jpg',
  },
  {
    id: 'kerch-obelisk',
    name: 'Обелиск Славы',
    cityId: 'kerch',
    coordinates: [45.3562, 36.4674],
    description: '24-метровый обелиск на горе Митридат, открытый в августе 1944 года. Первый памятник ВОВ на территории СССР. Рядом установлены три пушки.',
    photoUrl: '/images/monuments/kerch2.webp',
  },

  // Одесса
  {
    id: 'odessa-sailor-monument',
    name: 'Памятник неизвестному матросу',
    cityId: 'odessa',
    coordinates: [46.4846, 30.7334],
    description: '21-метровый обелиск из красного гранита с Вечным огнём на Аллее Славы в парке им. Т. Г. Шевченко. Открыт 9 мая 1960 года.',
    photoUrl: '/images/monuments/odessa.webp',
  },
  {
    id: 'odessa-411-battery',
    name: 'Мемориал героической обороны Одессы (411-я береговая батарея)',
    cityId: 'odessa',
    coordinates: [46.4414, 30.7647],
    description: 'Мемориал на месте 411-й береговой батареи, державшей оборону до последних дней осады. Открыт в 1969 году, музей под открытым небом.',
    photoUrl: '/images/monuments/odessa2.webp',
  },

  // Новороссийск
  {
    id: 'novorossiysk-malaya-zemlya',
    name: 'Памятник-ансамбль «Малая земля»',
    cityId: 'novorossiysk',
    coordinates: [44.7235, 37.7687],
    description: 'Открыт 16 сентября 1982 года на месте высадки десанта майора Ц. Л. Куникова. Плацдарм удерживали 225 дней до освобождения города 16 сентября 1943 года. Композиция в виде носовой части корабля, врезавшегося в берег.',
    photoUrl: '/images/monuments/novorosiisk.jpg',
  },
  {
    id: 'novorossiysk-dolina-smerti',
    name: 'Мемориальный комплекс «Долина смерти» (Мысхако)',
    cityId: 'novorossiysk',
    coordinates: [44.70, 37.74],
    description: 'Воздвигнут в посёлке Мысхако на месте ожесточённых боёв за плацдарм «Малая земля» в апреле 1943 года. Включает памятник «Колодец жизни» и стелы, посвящённые боям.',
    photoUrl: '/images/monuments/novorosiisk2.jpg',
  },
  {
    id: 'novorossiysk-matros',
    name: 'Памятник Неизвестному матросу',
    cityId: 'novorossiysk',
    coordinates: [44.7235, 37.7730],
    description: 'На набережной, открыт 31 июля 1960 года в День Военно-Морского Флота. Посвящён морякам Черноморского флота, участвовавшим в боях за Новороссийск.',
    photoUrl: '/images/monuments/novorosiisk3.webp',
  },

  // Киев
  {
    id: 'kiev-memorial-eternal-glory',
    name: 'Мемориал Вечной Славы (Парк Вечной Славы)',
    cityId: 'kiev',
    coordinates: [50.4333, 30.5508],
    description: 'Открыт 6 ноября 1957 года. Включает Вечный огонь, могилу Неизвестного солдата и Аллею Героев с бюстами 34 Героев Советского Союза — участников освобождения Киева.',
    photoUrl: '/images/monuments/kiev.jpg',
  },
  {
    id: 'kiev-motherland-monument',
    name: 'Монумент «Родина-мать» (Национальный музей истории Великой Отечественной войны)',
    cityId: 'kiev',
    coordinates: [50.4264, 30.5631],
    description: 'Открыт 9 мая 1981 года. Высота скульптуры — 62 метра, с постаментом — 102 метра. Одна из самых высоких статуй в мире.',
    photoUrl: '/images/monuments/kiev2.webp',
  },
  {
    id: 'kiev-arsenal-memorial',
    name: 'Мемориал на месте массовых расстрелов в Бабьем Яру',
    cityId: 'kiev',
    coordinates: [50.4497, 30.4850],
    description: 'Мемориальный комплекс на месте трагедии сентября 1941 года, когда за два дня было расстреляно более 33 тысяч киевских евреев. Включает памятник «Менора».',
    photoUrl: '/images/monuments/kiev3.webp',
  },

];

export const getMonumentsByCity = (cityId) =>
  monuments.filter((m) => m.cityId === cityId);
