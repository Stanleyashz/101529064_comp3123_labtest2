# 101529064_comp3123_labtest2 – Weather Forecast App

COMP 3123 – Full Stack Development I – Lab Test 2

A React weather app that shows the **current weather** and a **5-day forecast** for any city, using live data from the OpenWeatherMap API.

**Live demo:** https://101529064-comp3123-labtest2.vercel.app

## API Used

[OpenWeatherMap](https://openweathermap.org/) (free tier):

| Endpoint | Purpose |
|---|---|
| `https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}` | Current weather |
| `https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}` | 5 day / 3 hour forecast |
| `https://openweathermap.org/img/wn/{icon}@2x.png` | Weather condition icons |

## Features

- Search any city. The search box updates as you type (debounced), and you can also press **Search**.
- Current conditions: temperature, condition, description, weather icon, city and country, date, and the city's local time.
- Details: feels like, min/max temp, humidity, pressure, wind speed and direction, cloudiness, visibility, sunrise, sunset, sea level and coordinates.
- 5-day forecast with icons, high/low temperatures and chance of precipitation.
- °C / °F toggle.
- Recent-search chips for quick switching.
- Background theme that changes with the weather (clear, clouds, rain, snow, storm, mist, night).
- Clear error messages for unknown cities or an invalid API key.
- Responsive layout for desktop and mobile.

## React Concepts Used

- **State (`useState`)** for weather data, loading, errors, the unit toggle, the search text and recent cities.
- **Effects (`useEffect`)** to load Toronto on start, record recent searches, update the page title, and clean up the subscription on unmount.
- **Props** to pass data from `App` into `CurrentWeather`, `WeatherDetails`, `DetailItem`, `Forecast`, `SearchBar` and `UnitToggle`.
- **Custom hook (`useWeatherSearch`)** that contains the search logic.
- **RxJS observables:** each search term is pushed into a `Subject` and passed through `debounceTime`, `distinctUntilChanged` and `switchMap`, so typing doesn't flood the API and older requests are cancelled.
- **Axios** for HTTP requests, with `Promise.all` to fetch current weather and forecast in parallel.

## Project Structure

```
src/
  api/weatherApi.js          axios client + endpoints
  hooks/useWeatherSearch.js  RxJS search stream
  utils/format.js            unit conversion, dates, forecast grouping, themes
  components/
    SearchBar.jsx
    UnitToggle.jsx
    CurrentWeather.jsx
    WeatherDetails.jsx
    DetailItem.jsx
    Forecast.jsx
  App.jsx
  index.css
```

## Setup

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/<your-username>/101529064_comp3123_labtest2.git
   cd 101529064_comp3123_labtest2
   npm install
   ```
2. Get a free API key from https://home.openweathermap.org/api_keys.
3. Copy `.env.example` to `.env` and add your key:
   ```
   VITE_OWM_API_KEY=your_api_key_here
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
   Then open http://localhost:5173.

## Deployment (Vercel)

1. Import the GitHub repo at https://vercel.com/new (Vercel detects Vite automatically).
2. Under **Environment Variables**, add `VITE_OWM_API_KEY` with your key.
3. Deploy.

## Screenshots

### Current weather (Toronto)
![Toronto](screenshots/toronto.png)

### Searching another city
![Search](screenshots/search.png)

### Fahrenheit toggle
![Fahrenheit](screenshots/fahrenheit.png)

### City not found
![Error](screenshots/error.png)

### Mobile view
![Mobile](screenshots/mobile.png)

### Postman – current weather endpoint
![Postman](screenshots/postman.png)

## Notes and Assumptions

- The API returns temperatures in Kelvin (as in the sample JSON). The app converts them to °C or °F.
- Wind speed is returned in m/s and shown in km/h.
- Dates and times use the searched city's timezone (from the `timezone` field).
- The forecast uses the free `/forecast` endpoint (5 days, 3-hour steps). Each day shows the reading closest to midday plus that day's min/max.
- The API key is read from an environment variable and is not committed to the repo.
