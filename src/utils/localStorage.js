/**
 * LocalStorage utility functions for search history and theme persistence.
 */

const HISTORY_STORAGE_KEY = 'weather_search_history';
const THEME_STORAGE_KEY = 'weather_theme_mode';
const MAX_HISTORY_ITEMS = 20;

/**
 * Retrieve search history list from LocalStorage.
 * @returns {Array<object>} Array of search history records.
 */
export const getSearchHistory = () => {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error reading search history from LocalStorage:', error);
    return [];
  }
};

/**
 * Add or bump a city in search history.
 * Maintains up to 20 unique items, putting the most recent at the top.
 * @param {object} cityData - { id, name, country, temp, condition, icon, timestamp, lat, lon }
 * @returns {Array<object>} Updated search history array.
 */
export const addSearchHistory = (cityData) => {
  try {
    if (!cityData || !cityData.name) return getSearchHistory();

    const currentHistory = getSearchHistory();
    const normalizedName = cityData.name.trim().toLowerCase();
    const normalizedCountry = (cityData.country || '').trim().toLowerCase();

    // Filter out existing duplicates (by matching name & country)
    const filtered = currentHistory.filter((item) => {
      const itemCity = (item.name || '').trim().toLowerCase();
      const itemCountry = (item.country || '').trim().toLowerCase();
      if (normalizedCountry && itemCountry) {
        return !(itemCity === normalizedName && itemCountry === normalizedCountry);
      }
      return itemCity !== normalizedName;
    });

    const newEntry = {
      id: cityData.id || `${cityData.name}-${Date.now()}`,
      name: cityData.name,
      country: cityData.country || '',
      temp: typeof cityData.temp === 'number' ? Math.round(cityData.temp) : cityData.temp,
      condition: cityData.condition || '',
      description: cityData.description || '',
      icon: cityData.icon || '01d',
      timestamp: new Date().toISOString(),
      lat: cityData.lat,
      lon: cityData.lon,
    };

    // Prepend new entry and truncate to max limit
    const updated = [newEntry, ...filtered].slice(0, MAX_HISTORY_ITEMS);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error('Error adding to search history:', error);
    return getSearchHistory();
  }
};

/**
 * Remove an individual history entry by id or matching city name.
 * @param {string} id
 * @returns {Array<object>}
 */
export const removeSearchHistory = (id) => {
  try {
    const current = getSearchHistory();
    const updated = current.filter((item) => item.id !== id && item.name !== id);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error('Error removing search history item:', error);
    return getSearchHistory();
  }
};

/**
 * Clear all search history entries.
 * @returns {Array}
 */
export const clearSearchHistory = () => {
  try {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    return [];
  } catch (error) {
    console.error('Error clearing search history:', error);
    return [];
  }
};

/**
 * Get stored theme mode ('light' | 'dark'). Defaults to 'dark'.
 * @returns {string}
 */
export const getStoredThemeMode = () => {
  try {
    const mode = localStorage.getItem(THEME_STORAGE_KEY);
    if (mode === 'light' || mode === 'dark') {
      return mode;
    }
    return 'dark'; // Default sleek dark theme
  } catch (error) {
    return 'dark';
  }
};

/**
 * Store theme mode ('light' | 'dark').
 * @param {string} mode
 */
export const setStoredThemeMode = (mode) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch (error) {
    console.error('Error saving theme mode:', error);
  }
};
