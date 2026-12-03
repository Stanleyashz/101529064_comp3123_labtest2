// Temperatures from the API come in Kelvin
export const convertTemp = (kelvin, unit) => {
  const c = kelvin - 273.15;
  return unit === 'F' ? Math.round((c * 9) / 5 + 32) : Math.round(c);
};

// Shift a UNIX timestamp into the city's own timezone, then read it as UTC
const cityDate = (unix, tzOffset) => new Date((unix + tzOffset) * 1000);

export const formatTime = (unix, tzOffset) =>
  cityDate(unix, tzOffset).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  });

export const formatDay = (unix, tzOffset, style = 'long') =>
  cityDate(unix, tzOffset).toLocaleDateString('en-US', { weekday: style, timeZone: 'UTC' });

export const formatDate = (unix, tzOffset) =>
  cityDate(unix, tzOffset).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const dateKey = (unix, tzOffset) => cityDate(unix, tzOffset).toISOString().slice(0, 10);

export const windDirection = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export const capitalize = (text = '') => text.replace(/\b\w/g, (c) => c.toUpperCase());

// Group the 3-hour forecast list into one entry per day (excluding today)
export const summarizeForecast = (forecast) => {
  if (!forecast) return [];
  const tz = forecast.city.timezone;
  const today = dateKey(Date.now() / 1000, tz);
  const days = {};

  forecast.list.forEach((item) => {
    const key = dateKey(item.dt, tz);
    if (key === today) return;
    if (!days[key]) days[key] = { dt: item.dt, min: Infinity, max: -Infinity, entries: [] };
    days[key].min = Math.min(days[key].min, item.main.temp_min);
    days[key].max = Math.max(days[key].max, item.main.temp_max);
    days[key].entries.push(item);
  });

  return Object.entries(days)
    .slice(0, 5)
    .map(([key, day]) => {
      // use the reading closest to midday for the icon/description
      const midday = day.entries.reduce((best, e) => {
        const hour = cityDate(e.dt, tz).getUTCHours();
        const bestHour = cityDate(best.dt, tz).getUTCHours();
        return Math.abs(hour - 12) < Math.abs(bestHour - 12) ? e : best;
      });
      return {
        key,
        dt: midday.dt,
        tz,
        min: day.min,
        max: day.max,
        icon: midday.weather[0].icon.replace('n', 'd'),
        description: midday.weather[0].description,
        pop: Math.round(Math.max(...day.entries.map((e) => e.pop || 0)) * 100),
      };
    });
};

// Pick a background theme from the weather condition and day/night
export const themeFor = (weather) => {
  if (!weather) return 'theme-default';
  const night = weather.icon.endsWith('n');
  const main = weather.main.toLowerCase();
  if (night) return main === 'clear' ? 'theme-night' : 'theme-night-cloudy';
  if (['rain', 'drizzle'].includes(main)) return 'theme-rain';
  if (main === 'thunderstorm') return 'theme-storm';
  if (main === 'snow') return 'theme-snow';
  if (main === 'clear') return 'theme-clear';
  if (main === 'clouds') return 'theme-clouds';
  return 'theme-mist';
};
