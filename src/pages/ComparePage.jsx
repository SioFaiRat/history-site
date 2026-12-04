import { Link } from 'react-router-dom';
import { cities } from '../data/cities';
import { getHeroesByCity } from '../data/heroes';

const MAX_DAYS = 1100;

export default function ComparePage() {
  const rows = cities.map((city) => {
    const heroes = getHeroesByCity(city.id);
    const days = city.facts?.defenseDays || 0;
    return { city, heroes: heroes.length, days };
  });

  return (
    <div className="compare-page">
      <h1>Сравнение городов-героев</h1>
      <p>
        Сколько дней длилась оборона (или осада/оккупационный путь до освобождения)
        каждого города и сколько Героев Советского Союза связано с ним в нашей базе.
        Данные о героях пополняются через «Память народа».
      </p>

      <table className="compare-table">
        <thead>
          <tr>
            <th>Город</th>
            <th>Дни обороны</th>
            <th>Начало</th>
            <th>Освобождение</th>
            <th>Героев в базе</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ city, days, heroes }) => (
            <tr key={city.id}>
              <td>
                <Link to={`/cities/${city.id}`}>★ {city.name}</Link>
              </td>
              <td className="days-cell">
                <span
                  className="defense-bar"
                  style={{ width: `${Math.min((days / MAX_DAYS) * 80, 80)}px` }}
                  title={`${days} дней`}
                />
                {days}
                {city.defenseNote && (
                  <span className="footnote-icon" title={city.defenseNote}>
                    ⓘ
                  </span>
                )}
              </td>
              <td>{city.defenseStart || '—'}</td>
              <td>{city.defenseEnd || '—'}</td>
              <td>{heroes}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="footnote-legend">
        ⓘ — наведите на значок, чтобы увидеть пояснение к числу дней обороны
      </p>
    </div>
  );
}
