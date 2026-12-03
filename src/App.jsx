import { useEffect, useMemo, useState } from 'react';
import SearchBar from './components/SearchBar';
import UnitToggle from './components/UnitToggle';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import useWeatherSearch from './hooks/useWeatherSearch';
import { hasApiKey } from './api/weatherApi';
import { summarizeForecast, themeFor } from './utils/format';

const QUICK_CITIES = ['Toronto', 'Vancouver', 'London', 'Tokyo', 'Dubai'];

export default function App() {
  const { data, loading, error, search } = useWeatherSearch('Toronto');
  const [unit, setUnit] = useState('C');
  const [recent, setRecent] = useState([]);

  const current = data?.current;
  const forecastDays = useMemo(() => summarizeForecast(data?.forecast), [data]);

  // keep a short list of recently viewed cities
  useEffect(() => {
    if (!current) return;
    setRecent((list) => [current.name, ...list.filter((c) => c !== current.name)].slice(0, 5));
  }, [current]);

  // update the browser tab title whenever the city changes
  useEffect(() => {
    document.title = current ? `${current.name} · Weather Forecast` : 'Weather Forecast';
  }, [current]);

  const chips = recent.length > 1 ? recent : QUICK_CITIES;

  return (
    <div className={`app ${themeFor(current?.weather[0])}`}>
      <header className="header">
        <h1>
          Weather <strong>Forecast</strong>
        </h1>
        <UnitToggle unit={unit} onChange={setUnit} />
      </header>

      <main className="card">
        <div className="card-left">
          {current ? (
            <CurrentWeather weather={current} unit={unit} />
          ) : (
            <div className="placeholder">{loading ? 'Loading…' : 'Search for a city'}</div>
          )}
        </div>

        <div className="card-right">
          <SearchBar onSearch={search} loading={loading} />

          <div className="chips">
            <span className="chips-label">{recent.length > 1 ? 'Recent:' : 'Try:'}</span>
            {chips.map((city) => (
              <button key={city} type="button" className="chip" onClick={() => search(city)}>
                {city}
              </button>
            ))}
          </div>

          {!hasApiKey() && (
            <p className="message error">
              No API key found. Add VITE_OWM_API_KEY to your .env file and restart the dev server.
            </p>
          )}
          {error && <p className="message error">{error}</p>}

          {current && (
            <>
              <WeatherDetails weather={current} unit={unit} />
              <h3 className="section-title">5-Day Forecast</h3>
              <Forecast days={forecastDays} unit={unit} />
            </>
          )}
        </div>
      </main>

      <footer className="footer">
        Data from{' '}
        <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">
          OpenWeatherMap
        </a>{' '}
        · COMP 3123 Lab Test 2 · 101529064
      </footer>
    </div>
  );
}
