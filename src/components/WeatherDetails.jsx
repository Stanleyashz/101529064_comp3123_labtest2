import DetailItem from './DetailItem';
import { convertTemp, formatTime, windDirection } from '../utils/format';

export default function WeatherDetails({ weather, unit }) {
  const { main, wind, clouds, visibility, sys, timezone, coord } = weather;
  const t = (k) => `${convertTemp(k, unit)}°${unit}`;

  const items = [
    { icon: '🌡️', label: 'Feels like', value: t(main.feels_like) },
    { icon: '⬆️', label: 'Max temp', value: t(main.temp_max) },
    { icon: '⬇️', label: 'Min temp', value: t(main.temp_min) },
    { icon: '💧', label: 'Humidity', value: `${main.humidity} %` },
    { icon: '🧭', label: 'Air pressure', value: `${main.pressure} hPa` },
    {
      icon: '💨',
      label: 'Wind',
      value: `${(wind.speed * 3.6).toFixed(1)} km/h ${windDirection(wind.deg)}`,
    },
    { icon: '☁️', label: 'Cloudiness', value: `${clouds.all} %` },
    { icon: '👁️', label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km` },
    { icon: '🌅', label: 'Sunrise', value: formatTime(sys.sunrise, timezone) },
    { icon: '🌇', label: 'Sunset', value: formatTime(sys.sunset, timezone) },
    { icon: '🌊', label: 'Sea level', value: main.sea_level ? `${main.sea_level} hPa` : '—' },
    { icon: '🗺️', label: 'Coordinates', value: `${coord.lat.toFixed(2)}, ${coord.lon.toFixed(2)}` },
  ];

  return (
    <ul className="details">
      {items.map((item) => (
        <DetailItem key={item.label} {...item} />
      ))}
    </ul>
  );
}
