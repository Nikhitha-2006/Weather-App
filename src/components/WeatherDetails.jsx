import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  useTheme,
} from '@mui/material';
import {
  Thermostat as TempIcon,
  DeviceThermostat as FeelsLikeIcon,
  ArrowDownward as MinTempIcon,
  ArrowUpward as MaxTempIcon,
  WaterDrop as HumidityIcon,
  Air as WindSpeedIcon,
  Explore as WindDirIcon,
  Compress as PressureIcon,
  Visibility as VisibilityIcon,
  WbSunny as SunriseIcon,
  NightsStay as SunsetIcon,
} from '@mui/icons-material';
import {
  formatTemp,
  formatHumidity,
  formatWindSpeed,
  formatWindDirection,
  formatPressure,
  formatVisibility,
  formatTime,
} from '../utils/formatters';

export const WeatherDetails = ({ weather }) => {
  const theme = useTheme();

  if (!weather) return null;

  const {
    temp,
    feelsLike,
    tempMin,
    tempMax,
    humidity,
    windSpeed,
    windDeg,
    pressure,
    visibility,
    sunrise,
    sunset,
    timezone,
  } = weather;

  const detailItems = [
    {
      id: 'current-temp',
      label: 'Temperature',
      value: formatTemp(temp),
      subtext: 'Current reading',
      icon: <TempIcon />,
      accentColor: '#38bdf8',
    },
    {
      id: 'feels-like',
      label: 'Feels-like Temperature',
      value: formatTemp(feelsLike),
      subtext: 'Human perceived temp',
      icon: <FeelsLikeIcon />,
      accentColor: '#fb923c',
    },
    {
      id: 'min-temp',
      label: 'Minimum Temperature',
      value: formatTemp(tempMin),
      subtext: 'Expected low',
      icon: <MinTempIcon />,
      accentColor: '#60a5fa',
    },
    {
      id: 'max-temp',
      label: 'Maximum Temperature',
      value: formatTemp(tempMax),
      subtext: 'Expected high',
      icon: <MaxTempIcon />,
      accentColor: '#f87171',
    },
    {
      id: 'humidity',
      label: 'Humidity',
      value: formatHumidity(humidity),
      subtext: 'Moisture in atmosphere',
      icon: <HumidityIcon />,
      accentColor: '#06b6d4',
    },
    {
      id: 'wind-speed',
      label: 'Wind Speed',
      value: formatWindSpeed(windSpeed),
      subtext: 'Metric velocity (m/s)',
      icon: <WindSpeedIcon />,
      accentColor: '#10b981',
    },
    {
      id: 'wind-direction',
      label: 'Wind Direction',
      value: formatWindDirection(windDeg),
      subtext: 'Compass orientation',
      icon: <WindDirIcon />,
      accentColor: '#a855f7',
    },
    {
      id: 'pressure',
      label: 'Pressure',
      value: formatPressure(pressure),
      subtext: 'Sea level barometric',
      icon: <PressureIcon />,
      accentColor: '#ec4899',
    },
    {
      id: 'visibility',
      label: 'Visibility',
      value: formatVisibility(visibility),
      subtext: 'Clarity distance (km)',
      icon: <VisibilityIcon />,
      accentColor: '#14b8a6',
    },
    {
      id: 'sunrise',
      label: 'Sunrise',
      value: formatTime(sunrise, timezone),
      subtext: 'Morning dawn',
      icon: <SunriseIcon />,
      accentColor: '#eab308',
    },
    {
      id: 'sunset',
      label: 'Sunset',
      value: formatTime(sunset, timezone),
      subtext: 'Evening dusk',
      icon: <SunsetIcon />,
      accentColor: '#f97316',
    },
  ];

  return (
    <Box sx={{ width: '100%', mb: 4 }}>
      <Typography
        variant="h6"
        component="h3"
        sx={{
          fontWeight: 700,
          mb: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        Weather Metrics & Atmospheric Details
      </Typography>

      <Grid container spacing={2}>
        {detailItems.map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={item.id}>
            <Card
              elevation={0}
              sx={{
                height: '100%',
                borderRadius: 3,
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? 'rgba(17, 24, 39, 0.75)'
                    : '#ffffff',
                border: `1px solid ${theme.palette.divider}`,
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow:
                    theme.palette.mode === 'dark'
                      ? '0 12px 24px -6px rgba(0, 0, 0, 0.5)'
                      : '0 12px 24px -6px rgba(15, 23, 42, 0.08)',
                },
              }}
            >
              <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
                {/* Header Icon + Label */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      borderRadius: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: `${item.accentColor}20`,
                      color: item.accentColor,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontWeight={600}
                    sx={{ textTransform: 'uppercase', letterSpacing: '0.04em', fontSize: '0.75rem' }}
                  >
                    {item.label}
                  </Typography>
                </Box>

                {/* Metric Value */}
                <Typography
                  variant="h5"
                  component="div"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: theme.palette.text.primary,
                    mb: 0.5,
                  }}
                >
                  {item.value}
                </Typography>

                {/* Subtext */}
                <Typography variant="caption" color="text.secondary">
                  {item.subtext}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default WeatherDetails;
