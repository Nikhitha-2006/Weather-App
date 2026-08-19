/**
 * Formatting utilities for weather metrics, temperatures, timestamps, and wind vectors.
 */

/**
 * Format temperature to Celsius with degree symbol.
 * @param {number|null|undefined} temp
 * @returns {string} e.g. "28°C"
 */
export const formatTemp = (temp) => {
  if (temp === null || temp === undefined || isNaN(temp)) return '--°C';
  return `${Math.round(temp)}°C`;
};

/**
 * Format wind speed in meters per second.
 * @param {number|null|undefined} speed
 * @returns {string} e.g. "4.5 m/s"
 */
export const formatWindSpeed = (speed) => {
  if (speed === null || speed === undefined || isNaN(speed)) return '-- m/s';
  return `${Number(speed).toFixed(1)} m/s`;
};

/**
 * Convert wind degree angle (0-360) to compass direction label.
 * @param {number|null|undefined} deg
 * @returns {string} e.g. "NNE (25°)"
 */
export const formatWindDirection = (deg) => {
  if (deg === null || deg === undefined || isNaN(deg)) return 'N/A';
  const directions = [
    'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'
  ];
  const index = Math.round((deg % 360) / 22.5) % 16;
  return `${directions[index]} (${Math.round(deg)}°)`;
};

/**
 * Format visibility in kilometers.
 * OpenWeatherMap returns visibility in meters.
 * @param {number|null|undefined} meters
 * @returns {string} e.g. "10 km" or "8.5 km"
 */
export const formatVisibility = (meters) => {
  if (meters === null || meters === undefined || isNaN(meters)) return 'N/A';
  const km = meters / 1000;
  return km >= 10 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
};

/**
 * Format atmospheric pressure in hPa.
 * @param {number|null|undefined} pressure
 * @returns {string} e.g. "1012 hPa"
 */
export const formatPressure = (pressure) => {
  if (pressure === null || pressure === undefined || isNaN(pressure)) return 'N/A';
  return `${Math.round(pressure)} hPa`;
};

/**
 * Format humidity in percentage.
 * @param {number|null|undefined} humidity
 * @returns {string} e.g. "65%"
 */
export const formatHumidity = (humidity) => {
  if (humidity === null || humidity === undefined || isNaN(humidity)) return 'N/A';
  return `${Math.round(humidity)}%`;
};

/**
 * Format a UNIX timestamp (seconds) with optional timezone offset to a localized time string.
 * @param {number} unixSeconds
 * @param {number} timezoneOffsetSeconds (optional timezone offset from UTC in seconds)
 * @returns {string} e.g. "06:24 AM"
 */
export const formatTime = (unixSeconds, timezoneOffsetSeconds = 0) => {
  if (!unixSeconds) return 'N/A';
  try {
    // Calculate local city time using UTC milliseconds + offset
    const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'UTC', // interpret the shifted timestamp directly in UTC
    });
  } catch (error) {
    return new Date(unixSeconds * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  }
};

/**
 * Format ISO timestamp for search history display.
 * @param {string|Date} isoString
 * @returns {string} e.g. "Today, 3:45 PM" or "Aug 19, 3:45 PM"
 */
export const formatHistoryTimestamp = (isoString) => {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    const now = new Date();
    const isToday =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();

    const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

    if (isToday) {
      return `Today, ${timeStr}`;
    }

    return `${date.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ${timeStr}`;
  } catch (error) {
    return String(isoString);
  }
};

/**
 * Capitalize first letter of every word in weather description.
 * @param {string} desc
 * @returns {string} e.g. "Scattered Clouds"
 */
export const capitalizeWords = (desc) => {
  if (!desc) return '';
  return desc
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
};

/**
 * Get OpenWeatherMap official high-res icon URL.
 * @param {string} iconCode e.g. "01d", "10n"
 * @param {string} size e.g. "2x" or "4x"
 * @returns {string}
 */
export const getWeatherIconUrl = (iconCode, size = '4x') => {
  if (!iconCode) return 'https://openweathermap.org/img/wn/01d@4x.png';
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
};
