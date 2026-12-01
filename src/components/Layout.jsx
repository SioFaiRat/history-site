import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="layout">
      <header className="site-header">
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
