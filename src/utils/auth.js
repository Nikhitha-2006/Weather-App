/**
 * Authentication utility functions for WeatherNow.
 * Client-side authentication stored in LocalStorage for demonstration purposes.
 */

const AUTH_STORAGE_KEY = 'weather_auth';

export const DEMO_CREDENTIALS = {
  email: 'user@example.com',
  password: 'password123',
  name: 'Weather Explorer',
};

/**
 * Retrieve current authentication record from LocalStorage.
 * @returns {object|null} The stored auth object or null if not authenticated.
 */
export const getAuth = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email) {
      return parsed;
    }
    return null;
  } catch (error) {
    console.error('Error reading auth state from LocalStorage:', error);
    return null;
  }
};

/**
 * Store user authentication state in LocalStorage.
 * @param {object} user - User payload { email, name, loginAt }
 * @param {boolean} rememberMe - Whether to persist across browser sessions
 */
export const setAuth = (user, rememberMe = true) => {
  try {
    const authData = {
      email: user.email,
      name: user.name || user.email.split('@')[0],
      loginAt: new Date().toISOString(),
      rememberMe,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData));
    return authData;
  } catch (error) {
    console.error('Error writing auth state to LocalStorage:', error);
    return null;
  }
};

/**
 * Remove authentication state from LocalStorage.
 */
export const logout = () => {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing auth state from LocalStorage:', error);
  }
};

/**
 * Check if a user is currently logged in.
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  return getAuth() !== null;
};

/**
 * Validate login credentials against demo account.
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, error?: string, user?: object }}
 */
export const validateCredentials = (email, password) => {
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanPassword = (password || '').trim();

  if (!cleanEmail) {
    return { success: false, error: 'Email is required.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }

  if (!cleanPassword) {
    return { success: false, error: 'Password is required.' };
  }

  if (
    cleanEmail === DEMO_CREDENTIALS.email.toLowerCase() &&
    cleanPassword === DEMO_CREDENTIALS.password
  ) {
    return {
      success: true,
      user: {
        email: cleanEmail,
        name: DEMO_CREDENTIALS.name,
      },
    };
  }

  return {
    success: false,
    error: 'Invalid credentials. Please use demo account (user@example.com / password123).',
  };
};
