import React from 'react';
import {
  Card,
  CardActionArea,
  Box,
  Typography,
  IconButton,
  Chip,
  Tooltip,
  useTheme,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  LocationCity as CityIcon,
  AccessTime as TimeIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';
import {
  formatHistoryTimestamp,
  formatTemp,
  getWeatherIconUrl,
  capitalizeWords,
} from '../utils/formatters';

export const SearchHistoryItem = ({ item, onSelect, onDelete }) => {
  const theme = useTheme();

  if (!item) return null;

  const { id, name, country, temp, condition, description, icon, timestamp } = item;
  const iconUrl = icon ? getWeatherIconUrl(icon, '2x') : null;

  return (
    <Card
      elevation={0}
      sx={{
        width: '100%',
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        backgroundColor:
          theme.palette.mode === 'dark'
            ? 'rgba(17, 24, 39, 0.75)'
            : '#ffffff',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateX(4px)',
          borderColor: theme.palette.primary.main,
          boxShadow:
            theme.palette.mode === 'dark'
              ? '0 10px 20px -5px rgba(0, 0, 0, 0.5)'
              : '0 10px 20px -5px rgba(15, 23, 42, 0.08)',
        },
      }}
    >
      {/* Clickable Area for city selection */}
      <CardActionArea
        onClick={() => onSelect(name)}
        sx={{
          p: { xs: 2, sm: 2.5 },
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flex: 1,
          textAlign: 'left',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, overflow: 'hidden' }}>
          {/* Weather Icon / Avatar */}
          <Box
            sx={{
              width: 50,
              height: 50,
              borderRadius: 2.5,
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(255, 255, 255, 0.05)'
                  : 'rgba(2, 132, 199, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {iconUrl ? (
              <Box
                component="img"
                src={iconUrl}
                alt={condition || 'Weather'}
                sx={{ width: 42, height: 42 }}
              />
            ) : (
              <CityIcon color="primary" />
            )}
          </Box>

          {/* City Name & Search Time */}
          <Box sx={{ overflow: 'hidden' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography variant="h6" component="span" fontWeight={700} noWrap>
                {name}
              </Typography>
              {country && (
                <Chip
                  label={country}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    height: 22,
                    fontSize: '0.75rem',
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? 'rgba(56, 189, 248, 0.15)'
                        : 'rgba(2, 132, 199, 0.12)',
                    color: theme.palette.primary.main,
                  }}
                />
              )}
            </Box>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                mt: 0.5,
                fontSize: '0.75rem',
              }}
            >
              <TimeIcon fontSize="inherit" /> Searched {formatHistoryTimestamp(timestamp)}
            </Typography>
          </Box>
        </Box>

        {/* Right side: Temp badge & condition */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 1, sm: 2 },
            ml: 2,
            flexShrink: 0,
          }}
        >
          {temp !== undefined && temp !== null && (
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="h6" fontWeight={800} color="primary">
                {formatTemp(temp)}
              </Typography>
              {description && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 500 }}
                >
                  {capitalizeWords(description)}
                </Typography>
              )}
            </Box>
          )}

          <ArrowForwardIcon
            sx={{
              color: 'text.secondary',
              fontSize: 20,
              display: { xs: 'none', sm: 'block' },
            }}
          />
        </Box>
      </CardActionArea>

      {/* Delete Item Button */}
      <Box sx={{ pr: 1.5 }}>
        <Tooltip title={`Remove ${name} from history`}>
          <IconButton
            size="small"
            color="error"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
            aria-label={`delete ${name} history item`}
            sx={{
              p: 1,
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(239, 68, 68, 0.12)',
              },
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </Card>
  );
};

export default SearchHistoryItem;
