import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Chip,
  Typography,
  Tooltip,
  useTheme,
  CircularProgress,
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear as ClearIcon,
  LocationCity as CityIcon,
  MyLocation as MyLocationIcon,
} from '@mui/icons-material';

const POPULAR_CITIES = ['Hyderabad', 'Bengaluru', 'Mumbai', 'London', 'Tokyo', 'New York'];

export const SearchBar = ({
  onSearch,
  onLocationSearch,
  loading = false,
  locationLoading = false,
  initialValue = '',
}) => {
  const theme = useTheme();
  const [cityInput, setCityInput] = useState(initialValue);
  const [errorText, setErrorText] = useState('');

  const isBusy = loading || locationLoading;

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const query = cityInput.trim();

    if (!query) {
      setErrorText('Please enter a city name.');
      return;
    }

    setErrorText('');
    onSearch(query);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const handleClear = () => {
    setCityInput('');
    setErrorText('');
  };

  const handleChipClick = (city) => {
    setCityInput(city);
    setErrorText('');
    onSearch(city);
  };

  const handleLocationClick = () => {
    setErrorText('');
    if (onLocationSearch) {
      onLocationSearch();
    }
  };

  return (
    <Box sx={{ width: '100%', mb: 3 }}>
      {/* Search Input Form & Actions */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 1.5,
          alignItems: 'stretch',
        }}
      >
        <TextField
          id="city-search-input"
          fullWidth
          variant="outlined"
          placeholder="Search for a city (e.g., Hyderabad, London, Tokyo)..."
          value={cityInput}
          onChange={(e) => {
            setCityInput(e.target.value);
            if (errorText) setErrorText('');
          }}
          onKeyDown={handleKeyDown}
          error={Boolean(errorText)}
          helperText={errorText}
          disabled={isBusy}
          autoComplete="off"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color={errorText ? 'error' : 'primary'} />
                </InputAdornment>
              ),
              endAdornment: cityInput ? (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="clear search text"
                    onClick={handleClear}
                    edge="end"
                    size="small"
                    disabled={isBusy}
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
          sx={{
            flex: 1,
            '& .MuiOutlinedInput-root': {
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(17, 24, 39, 0.85)'
                  : '#ffffff',
            },
          }}
        />

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            id="city-search-button"
            type="submit"
            variant="contained"
            color="primary"
            disabled={isBusy}
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <SearchIcon />}
            sx={{
              flex: { xs: 1, sm: 'none' },
              px: { xs: 2.5, sm: 3.5 },
              py: { xs: 1.5, sm: 'auto' },
              minWidth: { sm: 120 },
              fontWeight: 700,
              fontSize: '0.95rem',
              borderRadius: 2.5,
            }}
          >
            {loading ? 'Searching...' : 'Search'}
          </Button>

          {onLocationSearch && (
            <Tooltip title="Get weather for your current location via GPS">
              <Button
                id="my-location-button"
                type="button"
                variant="outlined"
                color="secondary"
                onClick={handleLocationClick}
                disabled={isBusy}
                startIcon={
                  locationLoading ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : (
                    <MyLocationIcon />
                  )
                }
                sx={{
                  flex: { xs: 1, sm: 'none' },
                  px: { xs: 2, sm: 2.5 },
                  py: { xs: 1.5, sm: 'auto' },
                  minWidth: { sm: 150 },
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  borderRadius: 2.5,
                  borderWidth: 1.5,
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    borderWidth: 1.5,
                  },
                }}
              >
                {locationLoading ? 'Locating...' : 'My Location'}
              </Button>
            </Tooltip>
          )}
        </Box>
      </Box>

      {/* Quick Suggestions Chips */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flexWrap: 'wrap',
          mt: 1.5,
        }}
      >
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
          <CityIcon fontSize="inherit" /> Popular:
        </Typography>

        {POPULAR_CITIES.map((city) => (
          <Chip
            key={city}
            label={city}
            size="small"
            clickable
            onClick={() => handleChipClick(city)}
            disabled={isBusy}
            sx={{
              fontSize: '0.75rem',
              fontWeight: 500,
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(255, 255, 255, 0.06)'
                  : 'rgba(0, 0, 0, 0.05)',
              '&:hover': {
                backgroundColor: theme.palette.primary.main,
                color: '#ffffff',
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default SearchBar;

