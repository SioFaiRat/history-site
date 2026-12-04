import { useState, useEffect, useCallback } from 'react';

// По 3 фото на город, порядок — по хронологии начала обороны
const CITIES = [
  { id: 'brest', name: 'Брестская крепость', period: '22 июня — июль 1941',
    files: ['Брестская-крепость-в-1941-году-район-Тереспольских-ворот.jpg', 'brest2.jpg', 'brest3.jpg'] },
  { id: 'leningrad', name: 'Ленинград', period: '8 сент. 1941 — 27 янв. 1944',
    files: ['ленинград1.jpeg', 'Leningrad2.jpg', 'ленинград3.jpeg'] },
  { id: 'moscow', name: 'Москва', period: '30 сент. 1941 — 20 апр. 1942',
    files: ['москва1.jpg', 'москва2.jpeg', 'москва3.jpeg'] },
  { id: 'odessa', name: 'Одесса', period: '5 авг. — 16 окт. 1941',
    files: ['одесса1.jpeg', 'одесса2.jpeg', 'одесса3.jpeg'] },
  { id: 'sevastopol', name: 'Севастополь', period: '30 окт. 1941 — 4 июля 1942',
    files: ['севастополь1.jpeg', 'севастополь2.jpeg', 'севастополь3.jpeg'] },
  { id: 'tula', name: 'Тула', period: '30 окт. — 5 дек. 1941',
    files: ['тула1.jpeg', 'тула2.jpeg', 'тула3.jpeg'] },
  { id: 'smolensk', name: 'Смоленск', period: '1941 — 25 сент. 1943',
    files: ['смоленск1.jpeg', 'смоленск2.jpeg', 'смоленск3.jpeg'] },
  { id: 'stalingrad', name: 'Сталинград', period: '17 июля 1942 — 2 фев. 1943',
    files: ['сталинград1.jpeg', 'сталинград2.jpeg', 'сталинград3.jpeg'] },
  { id: 'kerch', name: 'Керчь', period: 'май — окт. 1942',
    files: ['керчь1.jpeg', 'керчь2.jpeg', 'керчь3.jpeg'] },
  { id: 'novorossiysk', name: 'Новороссийск', period: '1942 — 16 сент. 1943',
    files: ['новороссийск1.jpeg', 'новороссийск2.jpeg', 'новороссийск3.jpg'] },
  { id: 'kiev', name: 'Киев', period: '1941 — 6 нояб. 1943',
    files: ['kiev.jpeg', 'киев2.jpeg', 'киев3.jpg'] },
  { id: 'murmansk', name: 'Мурманск', period: '1941 — 1944',
    files: ['мурманск1.jpeg', 'мурманск2.jpeg', 'мурманск3.jpeg'] },
  { id: 'minsk', name: 'Минск', period: '1941 — 3 июля 1944',
    files: ['минск1.jpeg', 'минск2.jpeg', 'минск победа.jpeg'] },
];

// Разворачиваем города в плоский список слайдов
const SLIDES = CITIES.flatMap((city) =>
  city.files.map((file) => ({ src: file, name: city.name, period: city.period, cityId: city.id }))
);

const INTERVAL = 4500; // мс между слайдами

export default function HeroGallery() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % SLIDES.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [next, paused]);

  const goToCity = (cityId) => {
    const first = SLIDES.findIndex((s) => s.cityId === cityId);
    if (first !== -1) setIndex(first);
  };

  return (
    <div
      className="gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((slide, i) => (
        <div key={i} className={`gallery-slide ${i === index ? 'active' : ''}`}>
          <img
            src={`${import.meta.env.BASE_URL}chronologia/${slide.src}`}
            alt={slide.name}
            loading="lazy"
          />
        </div>
      ))}

      <div className="gallery-caption">
        <h3>{SLIDES[index].name}</h3>
        <p>{SLIDES[index].period}</p>
      </div>

      <button className="gallery-arrow gallery-arrow--left" onClick={prev} aria-label="Назад">‹</button>
      <button className="gallery-arrow gallery-arrow--right" onClick={next} aria-label="Вперёд">›</button>

      <div className="gallery-dots">
        {CITIES.map((city) => (
          <button
            key={city.id}
            className={`gallery-dot ${city.id === SLIDES[index].cityId ? 'active' : ''}`}
            onClick={() => goToCity(city.id)}
            aria-label={city.name}
          />
        ))}
      </div>
    </div>
  );
}
