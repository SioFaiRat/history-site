import { useState, useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import AudioPlayer from './AudioPlayer';

export default function Layout() {
  return (
    <div className="layout">
      <Header />
      <AudioPlayer /> {/* Добавь сюда */}
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  );
}

export default function Layout() {
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Прокрутка вниз — скрываем шапку
        setIsHeaderVisible(false);
      } else {
        // Прокрутка вверх — показываем шапку
        setIsHeaderVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div className="layout">
      <header className={`site-header ${!isHeaderVisible ? 'hidden' : ''}`}>
        <Link to="/" className="site-header__logo">
          ★ Города-герои
        </Link>
        <nav className="site-header__nav">
          <Link to="/" className="site-header__link">Карта</Link>
          <Link to="/timeline" className="site-header__link">Хронология</Link>
          <Link to="/compare" className="site-header__link">Сравнение</Link>
        </nav>
      </header>

      <main className="layout__main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>
          Источники: «Память народа» (pamyat-naroda.ru), «Подвиг народа»
          (podvignaroda.ru), ОБД «Мемориал» (obd-memorial.ru), Росархив.
        </p>
        <p>Учебный проект о 13 городах-героях Великой Отечественной войны.</p>
      </footer>
    </div>
  );
}
