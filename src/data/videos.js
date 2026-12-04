export const videosByCity = {
  // Брестская крепость
  brest: [
    {
      id: 'brest-fortress',
      title: 'Оборона Брестской крепости',
      embedUrl: 'https://rutube.ru/play/embed/8815f88e0ff2058b70fd26501b9d1376', // ← твоя ссылка, замени на нужную
      source: 'VK Видео'
    }
  ],

  // Москва
  moscow: [
    {
      id: 'moscow-battle',
      title: 'Битва за Москву 1941-1942',
      embedUrl: 'https://rutube.ru/play/embed/0bbd3693df190119fc2b47a035c97f04', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Ленинград
  leningrad: [
    {
      id: 'leningrad-blockade',
      title: 'Блокада Ленинграда',
      embedUrl: 'https://rutube.ru/play/embed/f7a58910afc26a6e6f0b438da81e8aa6', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Сталинград/Волгоград
  volgograd: [
    {
      id: 'stalingrad-battle',
      title: 'Сталинградская битва',
      embedUrl: 'https://rutube.ru/play/embed/21be9ea959c84793660ef337d80e37e6', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Севастополь
  sevastopol: [
    {
      id: 'sevastopol-defense',
      title: 'Оборона Севастополя 1941-1942',
      embedUrl: 'https://rutube.ru/play/embed/2800d2233f992a7c8ad92eeb6527b824', // НАЙТИ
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
      embedUrl: 'https://rutube.ru/play/embed/99719d373f3c0b318d6877973b35bb3a', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Керчь
  kerch: [
    {
      id: 'kerch-adjimushkay',
      title: 'Аджимушкайские каменоломни',
      embedUrl: 'https://rutube.ru/play/embed/81d62e1f3c4d332ab3a910681362d5ba', // НАЙТИ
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
      embedUrl: 'https://rutube.ru/play/embed/c10c6423f2a6b2a99b05c2971542115a', // НАЙТИ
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
      embedUrl: 'https://rutube.ru/play/embed/3b665325183dca50a95237dd956da12c', // НАЙТИ
      source: 'VK Видео'
    }
  ],

  // Смоленск
  smolensk: [
    {
      id: 'smolensk-battle',
      title: 'Смоленское сражение 1941',
      embedUrl: 'https://rutube.ru/play/embed/c5738733dcb3daad9fb4f538ca88d588', // НАЙТИ
      source: 'VK Видео'
    }
  ]
};

export const getVideosByCity = (cityId) => videosByCity[cityId] || [];
