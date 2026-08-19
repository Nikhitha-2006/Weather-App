import React from 'react';
import { Alert, AlertTitle, Box, Button, Typography, Paper } from '@mui/material';
import {
  VpnKey as KeyIcon,
  Refresh as RefreshIcon,
  SearchOff as SearchOffIcon,
  WifiOff as WifiOffIcon,
  LocationOff as LocationOffIcon,
  Error as ErrorIcon,
} from '@mui/icons-material';

/**
 * Reusable friendly error alert component for weather queries and API configuration.
 */
export const ErrorAlert = ({ error, onRetry, onClose }) => {
  if (!error) return null;

  const isMissingApiKey =
    error.code === 'MISSING_API_KEY' ||
    (typeof error.message === 'string' &&
      error.message.toLowerCase().includes('api key'));

  const isCityNotFound =
    error.code === 'CITY_NOT_FOUND' ||
    (typeof error.message === 'string' &&
      error.message.toLowerCase().includes('not found'));

  const isNetworkError =
    error.code === 'NETWORK_ERROR' ||
    (typeof error.message === 'string' &&
      error.message.toLowerCase().includes('internet'));

  const isLocationError =
    error.code === 'LOCATION_ERROR' ||
    error.code === 'PERMISSION_DENIED' ||
    error.code === 'POSITION_UNAVAILABLE' ||
    error.code === 'LOCATION_TIMEOUT' ||
    error.code === 'GEOLOCATION_UNSUPPORTED' ||
    (typeof error.message === 'string' &&
      (error.message.toLowerCase().includes('location') ||
        error.message.toLowerCase().includes('geolocation')));

  return (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        my: 2,
        borderRadius: 3,
        overflow: 'hidden',
      }}
    >
      <Alert
        severity={isMissingApiKey ? 'warning' : isCityNotFound ? 'info' : isLocationError ? 'warning' : 'error'}
        variant="filled"
        onClose={onClose}
        icon={
          isMissingApiKey ? (
            <KeyIcon fontSize="inherit" />
          ) : isLocationError ? (
            <LocationOffIcon fontSize="inherit" />
          ) : isCityNotFound ? (
            <SearchOffIcon fontSize="inherit" />
          ) : isNetworkError ? (
            <WifiOffIcon fontSize="inherit" />
          ) : (
            <ErrorIcon fontSize="inherit" />
          )
        }
        sx={{
          borderRadius: 3,
          p: 2,
          '& .MuiAlert-icon': {
            fontSize: 28,
            alignItems: 'center',
          },
        }}
      >
        <AlertTitle sx={{ fontWeight: 700, fontSize: '1.05rem', mb: 0.5 }}>
          {isMissingApiKey
            ? 'OpenWeatherMap API Key Required'
            : isLocationError
            ? 'Location Access Error'
            : isCityNotFound
            ? 'City Not Found'
            : isNetworkError
            ? 'Network Connection Error'
            : 'Unable to Fetch Weather'}
        </AlertTitle>

        <Typography variant="body2" sx={{ opacity: 0.95, lineHeight: 1.5 }}>
          {error.message || 'An unexpected error occurred. Please try again.'}
        </Typography>

        {isMissingApiKey && (
          <Box
            sx={{
              mt: 1.5,
              p: 1.5,
              borderRadius: 2,
              backgroundColor: 'rgba(0, 0, 0, 0.25)',
              fontFamily: 'monospace',
              fontSize: '0.85rem',
            }}
          >
            <strong>Setup Instructions:</strong>
            <br />
            1. Open the <code>.env</code> file in your project root.
            <br />
            2. Set <code>VITE_OPENWEATHER_API_KEY=your_actual_api_key</code>
            <br />
            3. Restart your Vite development server (<code>npm run dev</code>).
          </Box>
        )}

        {onRetry && (
          <Box sx={{ mt: 1.5 }}>
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              onClick={onRetry}
              startIcon={<RefreshIcon />}
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.5)',
                color: '#ffffff',
                fontWeight: 600,
                '&:hover': {
                  borderColor: '#ffffff',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                },
              }}
            >
              Try Again
            </Button>
          </Box>
        )}
      </Alert>
    </Paper>
  );
};

export default ErrorAlert;
