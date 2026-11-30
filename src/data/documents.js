// Document (Документ): id, title, archiveSource, scanUrl, cityId, date
// Ссылки на реальные архивные ресурсы: «Память народа», Подвиг народа, ОБД Мемориал, Росархив.

export const documents = [
  {
    id: 'decree-1965-moscow',
    title: 'Указ Президиума ВС СССР от 8 мая 1965 г. о присвоении звания «Город-герой» Москве и Ленинграду',
    archiveSource: 'Росархив / Ведомости Съезда народных депутатов',
    scanUrl: 'https://www.rosarkh.ru/',
    cityId: 'moscow',
    date: '1965-05-08',
  },
  {
    id: 'order-227',
    title: 'Приказ НКО №227 «Ни шагу назад!» от 28 июля 1942 г.',
    archiveSource: 'Подвиг народа (podvignaroda.ru)',
    scanUrl: 'https://podvignaroda.ru/?#id=15194381&tab=navDetailDocument',
    cityId: 'volgograd',
    date: '1942-07-28',
  },
  {
    id: 'brest-defense-acts',
    title: 'Акт и материалы расследования обороны Брестской крепости (1942–1945, трофейные документы вермахта)',
    archiveSource: 'Память народа (pamyat-naroda.ru)',
    scanUrl: 'https://pamyat-naroda.ru/',
    cityId: 'brest',
    date: '1942-01-01',
  },
  {
    id: 'leningrad-doroga-zhizni',
    title: 'Документы Ладожской военной флотилии и «Дороги жизни» (сезоны 1941–1943)',
    archiveSource: 'Память народа / ЦМО МО РФ',
    scanUrl: 'https://pamyat-naroda.ru/',
    cityId: 'leningrad',
    date: '1941-09-08',
  },
  {
    id: 'odessa-evacuation',
    title: 'Директива Ставки ВГК об эвакуации Одесского гарнизона (октябрь 1941)',
    archiveSource: 'Подвиг народа',
    scanUrl: 'https://podvignaroda.ru/',
    cityId: 'odessa',
    date: '1941-10-01',
  },
  // Смоленск
{
  id: 'smolensk-defense-order-1941',
  title: 'Приказ Ставки ВГК об обороне Смоленска (июль 1941)',
  archiveSource: 'Память народа (pamyat-naroda.ru)',
  scanUrl: 'https://pamyat-naroda.ru/',
  cityId: 'smolensk',
  date: '1941-07-10'
},
{
  id: 'smolensk-liberation-1943',
  title: 'Донесение об освобождении Смоленска (25 сентября 1943)',
  archiveSource: 'Подвиг народа (podvignaroda.ru)',
  scanUrl: 'https://podvignaroda.ru/',
  cityId: 'smolensk',
  date: '1943-09-25'
},
  {
  id: 'murmansk-defense-1941',
  title: 'Директива о обороне Мурманска и Кировской железной дороги (1941)',
  archiveSource: 'Память народа',
  scanUrl: 'https://pamyat-naroda.ru/',
  cityId: 'murmansk',
  date: '1941-06-29'
},
  // Тула
{
  id: 'tula-fond-r2230',
  title: 'Ф. Р-2230. Коллекция документов Великой Отечественной войны Советского Союза против фашистской Германии 1941–1945 гг.',
  archiveSource: 'ГАТО (Государственный архив Тульской области), фонд Р-2230',
  scanUrl: 'https://gato.tularegion.ru/stocks/27442',
  cityId: 'tula',
  date: '1942'
},
  // Минск
{
  id: 'minsk-liberation-order',
  title: 'Приказ Верховного Главнокомандующего об освобождении Минска (3 июля 1944)',
  archiveSource: 'Официальный сайт Президента Республики Беларусь',
  scanUrl: 'https://president.gov.by/ru/',
  cityId: 'minsk',
  date: '1944-07-03'
},
{
  id: 'minsk-partisan-documents',
  title: 'Документы Минского подполья и партизанского движения (1941–1944)',
  archiveSource: 'Национальный архив Республики Беларусь',
  scanUrl: 'https://archives.gov.by/',
  cityId: 'minsk',
  date: '1941-06-22'
},
  // Севастополь
{
  id: 'sevastopol-act-childhome',
  title: 'Акт № 1 по расследованию злодеяний в организованном по приказу германских оккупационных властей детском доме и доме старости',
  archiveSource: 'Президентская библиотека им. Б. Н. Ельцина (docs.historyrussia.org)',
  scanUrl: 'https://docs.historyrussia.org/ru/indexes/values/959772',
  cityId: 'sevastopol',
  date: '1944-06-28'
},
{
  id: 'sevastopol-act-uchkuevka',
  title: 'Акт о расправе немецких солдат над мирными жителями города Севастополя (Учкуевка)',
  archiveSource: 'Президентская библиотека им. Б. Н. Ельцина (docs.historyrussia.org)',
  scanUrl: 'https://docs.historyrussia.org/ru/indexes/values/959772',
  cityId: 'sevastopol',
  date: '1942-06-20'
},
{
  id: 'sevastopol-za-rodinu',
  title: 'Выпуск № 20 газеты «За Родину», издававшейся Севастопольской коммунистической подпольной организацией в тылу немцев',
  archiveSource: 'Президентская библиотека им. Б. Н. Ельцина (docs.historyrussia.org)',
  scanUrl: 'https://docs.historyrussia.org/ru/indexes/values/959772',
  cityId: 'sevastopol',
  date: '1943-11-26'
},
  // Керчь
{
  id: 'kerch-adzhimushkay-smersh',
  title: 'Докладная записка о фактах массового истребления советских людей, скрывавшихся в каменоломнях Аджимушкай',
  archiveSource: 'УФСБ по РК и Севастополю, проект «Без срока давности»; нач. УКР «Смерш» ОПА ген.-майор М. Белкин — В. Абакумову',
  scanUrl: 'https://xn--80aabgieomn8afgsnjq.xn--p1ai/rassekrecheny-dokumenty-o-tragedii-adzhimushkajskih-kamenolomen/',
  cityId: 'kerch',
  date: '1944-03-29'
},
  // Новороссийск
{
  id: 'novorossiysk-komendatura-order',
  title: 'Приказ немецкой комендатуры о выезде из Новороссийска',
  archiveSource: 'ГА РФ. Ф. Р-7021. Оп. 148. Д. 61. Л. 4',
  scanUrl: 'https://statearchive.ru/tests/24.html',
  cityId: 'novorossiysk',
  date: '1942-12-29'
},
{
  id: 'novorossiysk-act-zverstva',
  title: 'Из акта о зверствах немецко-фашистских захватчиков и их сообщников, учиненных ими за период нахождения в городе Новороссийске',
  archiveSource: 'ГА РФ. Ф. Р-7021. Оп. 16. Д. 11. Л. 9',
  scanUrl: 'https://statearchive.ru/tests/24.html',
  cityId: 'novorossiysk',
  date: '1943-10-18'
},
{
  id: 'novorossiysk-protokol-kapustin',
  title: 'Протокол опроса жителя Новороссийска Капустина Александра Семеновича',
  archiveSource: 'ГА РФ. Ф. Р-7021. Оп. 16. Д. 11. Л. 51-51об.',
  scanUrl: 'https://statearchive.ru/tests/24.html',
  cityId: 'novorossiysk',
  date: '1943-09-22'
},
{
  id: 'novorossiysk-act-vladimirovka',
  title: 'Акт Краснодарской краевой комиссии Чрезвычайной государственной комиссии о злодеяниях немецких захватчиков и их пособников',
  archiveSource: 'ГА РФ. Ф. Р-7021. Оп. 16. Д. 587. Л. 2-2об.',
  scanUrl: 'https://statearchive.ru/tests/24.html',
  cityId: 'novorossiysk',
  date: '1945-01-02'
},
{
  id: 'novorossiysk-ukaz-kunikov',
  title: 'Указ Президиума Верховного совета СССР о присвоении звания Героя Советского Союза начальствующему составу Красной армии (Ц. Л. Куникову — посмертно)',
  archiveSource: 'ГА РФ. Ф. Р-7523. Оп. 4. Д. 175. Л. 196',
  scanUrl: 'https://statearchive.ru/tests/24.html',
  cityId: 'novorossiysk',
  date: '1943-04-17'
},
  // Киев
{
  id: 'kiev-liberation-order-1943',
  title: 'Приказ Верховного Главнокомандующего об освобождении Киева (6 ноября 1943)',
  archiveSource: 'Официальный сайт Президента Украины (president.gov.ua)',
  scanUrl: 'https://www.president.gov.ua/',
  cityId: 'kiev',
  date: '1943-11-06'
},
{
  id: 'kiev-hero-title-1965',
  title: 'Указ Президиума Верховного Совета СССР о присвоении Киеву звания «Город-герой»',
  archiveSource: 'Ведомости Верховного Совета СССР, 1965',
  scanUrl: 'https://www.president.gov.ua/',
  cityId: 'kiev',
  date: '1965-05-08'
},
{
  id: 'kiev-defense-1941',
  title: 'Документы Киевской оборонительной операции (июль–сентябрь 1941)',
  archiveSource: 'ЦДАВО Украины (шифр фонда уточнить)',
  scanUrl: 'https://archives.gov.ua/',
  cityId: 'kiev',
  date: '1941-07-07'
},
];

export const getDocumentsByCity = (cityId) =>
  documents.filter((d) => d.cityId === cityId);
