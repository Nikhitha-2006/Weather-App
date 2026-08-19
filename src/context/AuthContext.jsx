import React, { createContext, useContext, useState, useEffect } from 'react';
import { getAuth, setAuth, logout, validateCredentials } from '../utils/auth';

const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  login: async () => {},
  logoutUser: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getAuth());

  // Listen for storage events (e.g., changes from other tabs)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'weather_auth') {
        setUser(getAuth());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogin = (email, password, rememberMe = true) => {
    const result = validateCredentials(email, password);
    if (result.success && result.user) {
      const savedUser = setAuth(result.user, rememberMe);
      setUser(savedUser);
      return { success: true, user: savedUser };
    }
    return { success: false, error: result.error || 'Authentication failed' };
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login: handleLogin,
        logoutUser: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
