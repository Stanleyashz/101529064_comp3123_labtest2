import { iconUrl } from '../api/weatherApi';
import { capitalize, convertTemp, formatDay } from '../utils/format';

export default function Forecast({ days, unit }) {
  if (!days.length) return null;

  return (
    <div className="forecast">
      {days.map((day) => (
        <div className="forecast-day" key={day.key} title={capitalize(day.description)}>
          <span className="forecast-name">{formatDay(day.dt, day.tz, 'short')}</span>
          <img src={iconUrl(day.icon)} alt={day.description} />
          <span className="forecast-max">{convertTemp(day.max, unit)}°</span>
          <span className="forecast-min">{convertTemp(day.min, unit)}°</span>
          <span className="forecast-pop">💧 {day.pop}%</span>
        </div>
      ))}
    </div>
  );
}
