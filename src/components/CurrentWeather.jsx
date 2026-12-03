import { iconUrl } from '../api/weatherApi';
import { capitalize, convertTemp, formatDate, formatDay, formatTime } from '../utils/format';

export default function CurrentWeather({ weather, unit }) {
  const { name, sys, dt, timezone, main } = weather;
  const condition = weather.weather[0];

  return (
    <section className="current">
      <div>
        <h2 className="day">{formatDay(dt, timezone)}</h2>
        <p className="date">{formatDate(dt, timezone)}</p>
        <p className="location">
          <span aria-hidden="true">📍</span> {name}, {sys.country}
        </p>
        <p className="local-time">Local time {formatTime(Date.now() / 1000, timezone)}</p>
      </div>

      <img
        className="current-icon"
        src={iconUrl(condition.icon, '@4x')}
        alt={condition.description}
      />

      <div>
        <p className="temp">
          {convertTemp(main.temp, unit)}°{unit}
        </p>
        <p className="condition">{condition.main}</p>
        <p className="description">{capitalize(condition.description)}</p>
      </div>
    </section>
  );
}
