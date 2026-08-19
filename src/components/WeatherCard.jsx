import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  useTheme,
  Stack,
  Divider,
} from '@mui/material';
import {
  LocationOn as LocationIcon,
  Thermostat as ThermostatIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material';
import {
  formatTemp,
  capitalizeWords,
  getWeatherIconUrl,
  formatTime,
} from '../utils/formatters';

export const WeatherCard = ({ weather }) => {
  const theme = useTheme();

  if (!weather) return null;

  const {
    name,
    country,
    temp,
    feelsLike,
    tempMin,
    tempMax,
    condition,
    description,
    icon,
    dt,
    timezone,
  } = weather;

  // Select dynamic weather gradient theme
  const getGradientBackground = (cond) => {
    const key = (cond || '').toLowerCase();
    if (key.includes('clear')) return theme.palette.weather.clear;
    if (key.includes('cloud')) return theme.palette.weather.clouds;
    if (key.includes('rain') || key.includes('drizzle')) return theme.palette.weather.rain;
    if (key.includes('snow')) return theme.palette.weather.snow;
    if (key.includes('thunder')) return theme.palette.weather.thunderstorm;
    if (key.includes('mist') || key.includes('fog') || key.includes('haze'))
      return theme.palette.weather.mist;
    return theme.palette.weather.clear;
  };

  const bgGradient = getGradientBackground(condition);
  const iconUrl = getWeatherIconUrl(icon, '4x');
  const localTime = formatTime(dt, timezone);

  return (
    <Card
      elevation={0}
      sx={{
        width: '100%',
        mb: 3,
        borderRadius: 4,
        background: bgGradient,
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.35)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 25px 45px -15px rgba(0, 0, 0, 0.45)',
        },
      }}
    >
      {/* Decorative ambient backdrop */}
      <Box
        sx={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
            gap: 3,
          }}
        >
          {/* Left Column: City, Condition, Temperature */}
          <Box sx={{ flex: 1 }}>
            {/* City & Country */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, flexWrap: 'wrap' }}>
              <LocationIcon sx={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: 28 }} />
              <Typography variant="h4" component="h2" sx={{ fontWeight: 800, color: '#ffffff' }}>
                {name}
              </Typography>
              {country && (
                <Chip
                  label={country}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#ffffff',
                    backdropFilter: 'blur(8px)',
                  }}
                />
              )}
            </Box>

            {/* Time / Update indicator */}
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.85)',
                display: 'flex',
                alignItems: 'center',
                gap: 0.8,
                mb: 2,
                fontSize: '0.85rem',
              }}
            >
              <TimeIcon fontSize="inherit" /> Local Time: {localTime}
            </Typography>

            {/* Main Temperature & Weather Icon */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 3 } }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '3.5rem', sm: '4.75rem', md: '5.5rem' },
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                  color: '#ffffff',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
                }}
              >
                {formatTemp(temp)}
              </Typography>

              <Box
                component="img"
                src={iconUrl}
                alt={description || condition}
                sx={{
                  width: { xs: 80, sm: 110 },
                  height: { xs: 80, sm: 110 },
                  filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.25))',
                }}
              />
            </Box>

            {/* Weather Condition and Description */}
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: '#ffffff',
                mt: 1,
                letterSpacing: '-0.01em',
              }}
            >
              {capitalizeWords(description || condition)}
            </Typography>
          </Box>

          {/* Right Column: Feels Like & Min/Max Temperature Badges */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'row', md: 'column' },
              alignItems: { xs: 'center', md: 'flex-end' },
              justifyContent: 'space-between',
              gap: 2,
              width: { xs: '100%', md: 'auto' },
              borderTop: { xs: '1px solid rgba(255, 255, 255, 0.2)', md: 'none' },
              pt: { xs: 2, md: 0 },
            }}
          >
            {/* Feels Like Card */}
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                backgroundColor: 'rgba(255, 255, 255, 0.18)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                minWidth: { xs: 'auto', sm: 160 },
                textAlign: { xs: 'left', md: 'right' },
              }}
            >
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.85)', display: 'block', fontWeight: 600 }}>
                FEELS LIKE
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#ffffff', mt: 0.2 }}>
                {formatTemp(feelsLike)}
              </Typography>
            </Box>

            {/* Min / Max Temp Range */}
            <Stack direction="row" spacing={1.5}>
              <Chip
                icon={<ArrowDownIcon sx={{ color: '#ffffff !important', fontSize: '1.1rem !important' }} />}
                label={`Min: ${formatTemp(tempMin)}`}
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  backdropFilter: 'blur(8px)',
                }}
              />
              <Chip
                icon={<ArrowUpIcon sx={{ color: '#ffffff !important', fontSize: '1.1rem !important' }} />}
                label={`Max: ${formatTemp(tempMax)}`}
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  backdropFilter: 'blur(8px)',
                }}
              />
            </Stack>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
