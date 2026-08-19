import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Box,
  Typography,
  Chip,
  Paper,
  Button,
  Snackbar,
  Alert,
  useTheme,
} from '@mui/material';
import {
  CloudQueue as CloudQueueIcon,
  History as HistoryIcon,
  MyLocation as MyLocationIcon,
} from '@mui/icons-material';
import { useLocation } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import WeatherDetails from '../components/WeatherDetails';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorAlert from '../components/ErrorAlert';
import { fetchWeatherByCity, fetchWeatherByCoords } from '../services/weatherService';
import { addSearchHistory, getSearchHistory } from '../utils/localStorage';

export const Dashboard = () => {
  const theme = useTheme();
  const location = useLocation();

  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Fetching latest weather data...');
  const [lastSearchType, setLastSearchType] = useState('city');
  const [lastCoords, setLastCoords] = useState(null);
  const [error, setError] = useState(null);
  const [recentSearches, setRecentSearches] = useState(() => getSearchHistory().slice(0, 5));
  const [toastMessage, setToastMessage] = useState('');

  // Handle weather lookup by city name
  const handleSearch = useCallback(async (cityName) => {
    if (!cityName || !cityName.trim()) return;

    setLoading(true);
    setLoadingMessage('Fetching latest weather data...');
    setError(null);
    setLastSearchType('city');

    try {
      const data = await fetchWeatherByCity(cityName);
      setWeatherData(data);

      // Save to search history (max 20 stored)
      const updatedHistory = addSearchHistory({
        id: `${data.name}-${data.country}-${Date.now()}`,
        name: data.name,
        country: data.country,
        temp: data.temp,
        condition: data.condition,
        description: data.description,
        icon: data.icon,
        lat: data.coord.lat,
        lon: data.coord.lon,
      });

      // Update recent quick chips
      setRecentSearches(updatedHistory.slice(0, 5));
    } catch (err) {
      setError(err);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle weather lookup using device's current GPS location
  const handleLocationSearch = useCallback(() => {
    if (!navigator.geolocation) {
      const err = new Error(
        'Geolocation is not supported by your browser. Please enter a city name manually.'
      );
      err.code = 'GEOLOCATION_UNSUPPORTED';
      setError(err);
      return;
    }

    setLocationLoading(true);
    setLoadingMessage('Detecting your GPS location...');
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLastCoords({ lat: latitude, lon: longitude });
        setLastSearchType('coords');
        setLoadingMessage('Fetching weather for your location...');

        try {
          const data = await fetchWeatherByCoords(latitude, longitude);
          setWeatherData(data);

          // Save to search history
          const updatedHistory = addSearchHistory({
            id: `${data.name}-${data.country}-${Date.now()}`,
            name: data.name,
            country: data.country,
            temp: data.temp,
            condition: data.condition,
            description: data.description,
            icon: data.icon,
            lat: data.coord.lat,
            lon: data.coord.lon,
          });

          setRecentSearches(updatedHistory.slice(0, 5));
          setToastMessage(`Updated weather for your location: ${data.name}${data.country ? `, ${data.country}` : ''}`);
        } catch (err) {
          setError(err);
          setWeatherData(null);
        } finally {
          setLocationLoading(false);
        }
      },
      (geoError) => {
        setLocationLoading(false);
        let message = 'Unable to retrieve your location.';
        let code = 'LOCATION_ERROR';

        switch (geoError.code) {
          case geoError.PERMISSION_DENIED:
            message =
              'Location permission was denied. Please allow location permissions in your browser address bar or search by city name.';
            code = 'PERMISSION_DENIED';
            break;
          case geoError.POSITION_UNAVAILABLE:
            message =
              'Location information is currently unavailable. Please try again or search by city name.';
            code = 'POSITION_UNAVAILABLE';
            break;
          case geoError.TIMEOUT:
            message =
              'The request to get your location timed out. Please check your network and try again.';
            code = 'LOCATION_TIMEOUT';
            break;
          default:
            message = geoError.message || message;
            break;
        }

        const err = new Error(message);
        err.code = code;
        setError(err);
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000,
      }
    );
  }, []);

  // Check if city was passed via navigation (e.g. from History page)
  useEffect(() => {
    if (location.state && location.state.searchCity) {
      const targetCity = location.state.searchCity;
      // Clear navigation state to prevent re-fetching on normal refreshes
      window.history.replaceState({}, document.title);
      handleSearch(targetCity);
    }
  }, [location.state, handleSearch]);

  const isBusy = loading || locationLoading;

  return (
    <Container maxWidth="lg" sx={{ py: 4, minHeight: 'calc(100vh - 80px)' }}>
      {/* Header Section */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h4"
          component="h1"
          fontWeight={800}
          gutterBottom
          sx={{
            background:
              theme.palette.mode === 'dark'
                ? 'linear-gradient(90deg, #ffffff 0%, #38bdf8 100%)'
                : 'linear-gradient(90deg, #0f172a 0%, #0284c7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Weather Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Get real-time global weather conditions, forecasts, and atmospheric metrics.
        </Typography>
      </Box>

      {/* City Search Bar & Location Action */}
      <SearchBar
        onSearch={handleSearch}
        onLocationSearch={handleLocationSearch}
        loading={loading}
        locationLoading={locationLoading}
      />

      {/* Quick History Chips (if available) */}
      {recentSearches.length > 0 && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, flexWrap: 'wrap' }}>
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <HistoryIcon fontSize="inherit" /> Recent:
          </Typography>
          {recentSearches.map((item) => (
            <Chip
              key={item.id}
              label={`${item.name}${item.country ? `, ${item.country}` : ''}`}
              size="small"
              clickable
              onClick={() => handleSearch(item.name)}
              disabled={isBusy}
              sx={{
                fontSize: '0.8rem',
                fontWeight: 600,
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? 'rgba(56, 189, 248, 0.1)'
                    : 'rgba(2, 132, 199, 0.08)',
                color: theme.palette.primary.main,
                borderColor: theme.palette.divider,
                border: '1px solid',
                '&:hover': {
                  backgroundColor: theme.palette.primary.main,
                  color: '#ffffff',
                },
              }}
            />
          ))}
        </Box>
      )}

      {/* Error Alert Display */}
      {error && !isBusy && (
        <ErrorAlert
          error={error}
          onRetry={() => {
            if (lastSearchType === 'coords') {
              handleLocationSearch();
            } else if (weatherData?.name) {
              handleSearch(weatherData.name);
            }
          }}
          onClose={() => setError(null)}
        />
      )}

      {/* Loading Skeleton */}
      {isBusy && <LoadingSkeleton message={loadingMessage} />}

      {/* Weather Results */}
      {!isBusy && weatherData && (
        <Box sx={{ mt: 2 }}>
          {/* Main Hero Card */}
          <WeatherCard weather={weatherData} />

          {/* Detailed 11-metric grid */}
          <WeatherDetails weather={weatherData} />
        </Box>
      )}

      {/* Empty State before first search */}
      {!isBusy && !weatherData && !error && (
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 6 },
            mt: 4,
            textAlign: 'center',
            borderRadius: 4,
            border: `1px dashed ${theme.palette.divider}`,
            backgroundColor:
              theme.palette.mode === 'dark'
                ? 'rgba(17, 24, 39, 0.4)'
                : 'rgba(255, 255, 255, 0.6)',
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              mx: 'auto',
              mb: 2,
              borderRadius: '50%',
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(56, 189, 248, 0.1)'
                  : 'rgba(2, 132, 199, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CloudQueueIcon sx={{ fontSize: 44, color: theme.palette.primary.main }} />
          </Box>

          <Typography variant="h5" fontWeight={700} gutterBottom>
            Search for a city or use your location
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ maxWidth: 480, mx: 'auto', mb: 3 }}
          >
            Enter any city name above, choose from popular cities, or click below to immediately detect weather conditions right where you are.
          </Typography>

          <Button
            id="empty-state-location-btn"
            variant="contained"
            color="primary"
            startIcon={<MyLocationIcon />}
            onClick={handleLocationSearch}
            disabled={isBusy}
            sx={{
              borderRadius: 2.5,
              px: 3.5,
              py: 1.2,
              fontWeight: 700,
              fontSize: '0.95rem',
              boxShadow: '0 8px 20px rgba(2, 132, 199, 0.3)',
            }}
          >
            Use My Location
          </Button>
        </Paper>
      )}

      {/* Toast Notification */}
      <Snackbar
        open={Boolean(toastMessage)}
        autoHideDuration={4000}
        onClose={() => setToastMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="info" onClose={() => setToastMessage('')} sx={{ borderRadius: 3 }}>
          {toastMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Dashboard;

