import { createTheme } from '@mui/material/styles';

/**
 * Generate customized MUI Theme based on the active mode ('light' | 'dark').
 * Modern, weather-themed styling with rich typography, glassmorphism, and smooth roundings.
 * @param {'light' | 'dark'} mode
 */
export const createAppTheme = (mode = 'dark') => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#38bdf8' : '#0284c7', // Sky Cyan / Azure
        light: isDark ? '#7dd3fc' : '#38bdf8',
        dark: isDark ? '#0369a1' : '#075985',
        contrastText: isDark ? '#0f172a' : '#ffffff',
      },
      secondary: {
        main: isDark ? '#fbbf24' : '#d97706', // Sun Amber / Gold
        light: '#fde68a',
        dark: '#b45309',
        contrastText: '#0f172a',
      },
      background: {
        default: isDark ? '#090d16' : '#f0f4f8',
        paper: isDark ? '#111827' : '#ffffff',
        subtle: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.8)',
        glass: isDark
          ? 'rgba(17, 24, 39, 0.75)'
          : 'rgba(255, 255, 255, 0.85)',
      },
      text: {
        primary: isDark ? '#f8fafc' : '#0f172a',
        secondary: isDark ? '#94a3b8' : '#64748b',
      },
      divider: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
      weather: {
        clear: isDark
          ? 'linear-gradient(135deg, #1e3a8a 0%, #0369a1 50%, #0284c7 100%)'
          : 'linear-gradient(135deg, #0284c7 0%, #38bdf8 60%, #bae6fd 100%)',
        clouds: isDark
          ? 'linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%)'
          : 'linear-gradient(135deg, #64748b 0%, #94a3b8 50%, #cbd5e1 100%)',
        rain: isDark
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #1e3a8a 100%)'
          : 'linear-gradient(135deg, #334155 0%, #475569 50%, #60a5fa 100%)',
        snow: isDark
          ? 'linear-gradient(135deg, #1e293b 0%, #38bdf8 50%, #e0f2fe 100%)'
          : 'linear-gradient(135deg, #bae6fd 0%, #e0f2fe 50%, #f8fafc 100%)',
        thunderstorm: isDark
          ? 'linear-gradient(135deg, #18181b 0%, #312e81 50%, #4c1d95 100%)'
          : 'linear-gradient(135deg, #312e81 0%, #4c1d95 50%, #6d28d9 100%)',
        mist: isDark
          ? 'linear-gradient(135deg, #1e293b 0%, #334155 60%, #475569 100%)'
          : 'linear-gradient(135deg, #94a3b8 0%, #cbd5e1 60%, #e2e8f0 100%)',
      },
    },
    typography: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      h1: {
        fontFamily: "'Outfit', 'Inter', sans-serif",
        fontWeight: 800,
        letterSpacing: '-0.025em',
      },
      h2: {
        fontFamily: "'Outfit', 'Inter', sans-serif",
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h3: {
        fontFamily: "'Outfit', 'Inter', sans-serif",
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h4: {
        fontFamily: "'Outfit', 'Inter', sans-serif",
        fontWeight: 700,
        letterSpacing: '-0.015em',
      },
      h5: {
        fontFamily: "'Outfit', 'Inter', sans-serif",
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
      h6: {
        fontFamily: "'Outfit', 'Inter', sans-serif",
        fontWeight: 600,
      },
      subtitle1: {
        fontWeight: 500,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
        letterSpacing: '0.01em',
      },
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            minHeight: '100vh',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            padding: '10px 22px',
            fontSize: '0.95rem',
            boxShadow: 'none',
            '&:hover': {
              boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.15)',
            },
          },
          containedPrimary: {
            background: isDark
              ? 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)'
              : 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
            color: '#ffffff',
            '&:hover': {
              background: isDark
                ? 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)'
                : 'linear-gradient(135deg, #075985 0%, #0284c7 100%)',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            backgroundImage: 'none',
            backgroundColor: isDark ? 'rgba(17, 24, 39, 0.75)' : '#ffffff',
            backdropFilter: 'blur(12px)',
            border: isDark
              ? '1px solid rgba(255, 255, 255, 0.08)'
              : '1px solid rgba(226, 232, 240, 0.8)',
            boxShadow: isDark
              ? '0 10px 30px -5px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)'
              : '0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.03)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            backgroundImage: 'none',
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            transition: 'all 0.2s ease',
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.6)' : '#ffffff',
            '& fieldset': {
              borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.15)',
            },
            '&:hover fieldset': {
              borderColor: isDark ? '#38bdf8' : '#0284c7',
            },
            '&.Mui-focused fieldset': {
              borderColor: isDark ? '#38bdf8' : '#0284c7',
              borderWidth: '2px',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            fontWeight: 500,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 20,
            padding: '8px',
          },
        },
      },
    },
  });
};
