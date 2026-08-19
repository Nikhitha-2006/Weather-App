import axios from 'axios';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Retrieve the configured OpenWeatherMap API key from environment variables.
 * @returns {string|null}
 */
export const getApiKey = () => {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!key || key.trim() === '' || key === 'YOUR_API_KEY_HERE') {
    return null;
  }
  return key.trim();
};

/**
 * Check if the OpenWeatherMap API key is configured.
 * @returns {boolean}
 */
export const isApiKeyConfigured = () => {
  return getApiKey() !== null;
};

/**
 * Standardize OpenWeatherMap raw response into clean, application-ready weather data object.
 * @param {object} data - Raw response from OpenWeatherMap
 * @returns {object} Formatted weather payload
 */
const transformWeatherData = (data) => {
  const weatherItem = data.weather && data.weather[0] ? data.weather[0] : {};
  const main = data.main || {};
  const wind = data.wind || {};
  const sys = data.sys || {};

  return {
    id: data.id,
    name: data.name,
    country: sys.country || '',
    coord: {
      lat: data.coord?.lat,
      lon: data.coord?.lon,
    },
    temp: main.temp,
    feelsLike: main.feels_like,
    tempMin: main.temp_min,
    tempMax: main.temp_max,
    humidity: main.humidity,
    pressure: main.pressure,
    visibility: data.visibility, // in meters
    windSpeed: wind.speed, // in m/s (metric)
    windDeg: wind.deg, // in degrees
    condition: weatherItem.main || 'Clear',
    description: weatherItem.description || 'clear sky',
    icon: weatherItem.icon || '01d',
    sunrise: sys.sunrise,
    sunset: sys.sunset,
    timezone: data.timezone || 0, // timezone shift in seconds
    dt: data.dt,
    lastFetched: new Date().toISOString(),
  };
};

/**
 * Handle and normalize Axios and OpenWeatherMap errors.
 * @param {Error} error
 * @returns {Error} Custom structured error
 */
const handleApiError = (error) => {
  if (error.code === 'MISSING_API_KEY') {
    return error;
  }

  if (error.response) {
    const status = error.response.status;
    const message = error.response.data?.message || '';

    if (status === 404) {
      const err = new Error('City not found. Please check the spelling and try again.');
      err.code = 'CITY_NOT_FOUND';
      err.status = 404;
      return err;
    }

    if (status === 401) {
      const err = new Error(
        'Invalid OpenWeatherMap API Key. Please verify your VITE_OPENWEATHER_API_KEY in the .env file.'
      );
      err.code = 'INVALID_API_KEY';
      err.status = 401;
      return err;
    }

    if (status === 429) {
      const err = new Error('API rate limit exceeded. Please wait a moment before searching again.');
      err.code = 'RATE_LIMITED';
      err.status = 429;
      return err;
    }

    const err = new Error(message || 'Weather service encountered an unexpected error.');
    err.code = `HTTP_${status}`;
    err.status = status;
    return err;
  }

  if (error.request) {
    const err = new Error(
      'Unable to connect to the weather service. Please check your internet connection.'
    );
    err.code = 'NETWORK_ERROR';
    return err;
  }

  return error;
};

/**
 * Fetch current weather data for a city by name.
 * Uses metric units (°C, m/s).
 * @param {string} cityName - Name of the city
 * @returns {Promise<object>} Transformed weather data
 */
export const fetchWeatherByCity = async (cityName) => {
  const cleanCity = (cityName || '').trim();

  if (!cleanCity) {
    const err = new Error('Please enter a city name to search.');
    err.code = 'EMPTY_CITY';
    throw err;
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    const err = new Error(
      'OpenWeatherMap API Key is missing. Please add VITE_OPENWEATHER_API_KEY=your_key to your .env file and restart the development server.'
    );
    err.code = 'MISSING_API_KEY';
    throw err;
  }

  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: cleanCity,
        units: 'metric',
        appid: apiKey,
      },
    });

    return transformWeatherData(response.data);
  } catch (error) {
    throw handleApiError(error);
  }
};

/**
 * Fetch current weather data by geographic coordinates (lat, lon).
 * @param {number} lat
 * @param {number} lon
 * @returns {Promise<object>} Transformed weather data
 */
export const fetchWeatherByCoords = async (lat, lon) => {
  const apiKey = getApiKey();
  if (!apiKey) {
    const err = new Error(
      'OpenWeatherMap API Key is missing. Please add VITE_OPENWEATHER_API_KEY to your .env file.'
    );
    err.code = 'MISSING_API_KEY';
    throw err;
  }

  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        units: 'metric',
        appid: apiKey,
      },
    });

    return transformWeatherData(response.data);
  } catch (error) {
    throw handleApiError(error);
  }
};
