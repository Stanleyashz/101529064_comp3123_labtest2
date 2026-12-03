import axios from 'axios';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;

const client = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  timeout: 10000,
});

// Current weather (same endpoint as the Postman sample, returns temps in Kelvin)
export const getCurrentWeather = (city) =>
  client.get('/weather', { params: { q: city, appid: API_KEY } }).then((res) => res.data);

// 5 day / 3 hour forecast (free tier)
export const getForecast = (city) =>
  client.get('/forecast', { params: { q: city, appid: API_KEY } }).then((res) => res.data);

export const getWeatherBundle = async (city) => {
  const [current, forecast] = await Promise.all([getCurrentWeather(city), getForecast(city)]);
  return { current, forecast };
};

export const iconUrl = (code, size = '@2x') =>
  `https://openweathermap.org/img/wn/${code}${size}.png`;

export const hasApiKey = () => Boolean(API_KEY) && API_KEY !== 'your_api_key_here';
