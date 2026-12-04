export const videosByCity = {
  // Брестская крепость
  brest: [
    {
      id: 'brest-fortress',
      title: 'Оборона Брестской крепости',
      embedUrl: 'https://rutube.ru/play/embed/f7a58910afc26a6e6f0b438da81e8aa6', // ← твоя ссылка, замени на нужную
      source: 'VK Видео'
    }
  ],

  // Москва
  moscow: [
    {
      id: 'moscow-battle',
      title: 'Битва за Москву 1941-1942',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Ленинград
  leningrad: [
    {
      id: 'leningrad-blockade',
      title: 'Блокада Ленинграда',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Сталинград/Волгоград
  volgograd: [
    {
      id: 'stalingrad-battle',
      title: 'Сталинградская битва',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Севастополь
  sevastopol: [
    {
      id: 'sevastopol-defense',
      title: 'Оборона Севастополя 1941-1942',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Одесса
  odessa: [
    {
      id: 'odessa-defense',
      title: 'Оборона Одессы 1941',
      embedUrl: 'https://rutube.ru/play/embed/42332ed2c5dd2e2b7c78fee9c7990edb', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Киев
  kiev: [
    {
      id: 'kiev-liberation',
      title: 'Освобождение Киева 1943',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Керчь
  kerch: [
    {
      id: 'kerch-adjimushkay',
      title: 'Аджимушкайские каменоломни',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Новороссийск
  novorossiysk: [
    {
      id: 'malaya-zemlya',
      title: 'Малая земля',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Минск
  minsk: [
    {
      id: 'minsk-liberation',
      title: 'Освобождение Минска 1944',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Тула
  tula: [
    {
      id: 'tula-defense',
      title: 'Оборона Тулы 1941',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Мурманск
  murmansk: [
    {
      id: 'murmansk-defense',
      title: 'Оборона Мурманска',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Смоленск
  smolensk: [
    {
      id: 'smolensk-battle',
      title: 'Смоленское сражение 1941',
      embedUrl: 'https://vk.com/video_ext.php?oid=-156272729&id=456239052', // НАЙТИ
      source: 'VK Видео'
    }
  ]
};

export const getVideosByCity = (cityId) => videosByCity[cityId] || [];
