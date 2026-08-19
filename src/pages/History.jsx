import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
  Alert,
  TextField,
  InputAdornment,
  useTheme,
} from '@mui/material';
import {
  DeleteSweep as ClearAllIcon,
  SearchOff as SearchOffIcon,
  Search as SearchIcon,
  Dashboard as DashboardIcon,
  History as HistoryIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import SearchHistoryItem from '../components/SearchHistoryItem';
import {
  getSearchHistory,
  removeSearchHistory,
  clearSearchHistory,
} from '../utils/localStorage';

export const History = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const [historyList, setHistoryList] = useState([]);
  const [filterQuery, setFilterQuery] = useState('');
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Load history on mount
  useEffect(() => {
    setHistoryList(getSearchHistory());
  }, []);

  const handleSelectCity = (cityName) => {
    navigate('/dashboard', { state: { searchCity: cityName } });
  };

  const handleDeleteItem = (id) => {
    const updated = removeSearchHistory(id);
    setHistoryList(updated);
    setToastMessage('City removed from history.');
  };

  const handleConfirmClearAll = () => {
    const updated = clearSearchHistory();
    setHistoryList(updated);
    setClearDialogOpen(false);
    setToastMessage('All search history cleared.');
  };

  const filteredHistory = historyList.filter((item) => {
    const query = filterQuery.trim().toLowerCase();
    if (!query) return true;
    const nameMatch = (item.name || '').toLowerCase().includes(query);
    const countryMatch = (item.country || '').toLowerCase().includes(query);
    return nameMatch || countryMatch;
  });

  return (
    <Container maxWidth="md" sx={{ py: 4, minHeight: 'calc(100vh - 80px)' }}>
      {/* Header with Title & Clear All Action */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            component="h1"
            fontWeight={800}
            gutterBottom
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              background:
                theme.palette.mode === 'dark'
                  ? 'linear-gradient(90deg, #ffffff 0%, #38bdf8 100%)'
                  : 'linear-gradient(90deg, #0f172a 0%, #0284c7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            <HistoryIcon sx={{ color: theme.palette.primary.main, fontSize: 36 }} />
            Search History
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {historyList.length > 0
              ? `Saved searches (${historyList.length}/20). Click any city to view live weather.`
              : 'Keep track of all your searched cities.'}
          </Typography>
        </Box>

        {historyList.length > 0 && (
          <Button
            id="clear-all-history-button"
            variant="outlined"
            color="error"
            startIcon={<ClearAllIcon />}
            onClick={() => setClearDialogOpen(true)}
            sx={{
              borderRadius: 2.5,
              fontWeight: 600,
              textTransform: 'none',
              borderColor: 'rgba(239, 68, 68, 0.4)',
              '&:hover': {
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.08)',
              },
            }}
          >
            Clear All History
          </Button>
        )}
      </Box>

      {/* Filter / Search within history */}
      {historyList.length > 3 && (
        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Filter saved cities..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              maxWidth: 320,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2.5,
              },
            }}
          />
        </Box>
      )}

      {/* History Items List */}
      {filteredHistory.length > 0 ? (
        <Stack spacing={2}>
          {filteredHistory.map((item) => (
            <SearchHistoryItem
              key={item.id}
              item={item}
              onSelect={handleSelectCity}
              onDelete={handleDeleteItem}
            />
          ))}
        </Stack>
      ) : (
        /* Empty State */
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 6 },
            mt: 2,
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
              width: 72,
              height: 72,
              mx: 'auto',
              mb: 2,
              borderRadius: '50%',
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(255, 255, 255, 0.05)'
                  : 'rgba(0, 0, 0, 0.04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <SearchOffIcon sx={{ fontSize: 36, color: 'text.secondary' }} />
          </Box>

          <Typography variant="h5" fontWeight={700} gutterBottom>
            {filterQuery ? 'No matching cities found.' : 'No cities searched yet.'}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ maxWidth: 400, mx: 'auto', mb: 3 }}
          >
            {filterQuery
              ? `No search history items matching "${filterQuery}".`
              : 'Search for cities in the dashboard to build your recent history list and easily access forecasts.'}
          </Typography>

          <Button
            variant="contained"
            color="primary"
            startIcon={<DashboardIcon />}
            onClick={() => navigate('/dashboard')}
            sx={{ borderRadius: 2.5, px: 3, fontWeight: 700 }}
          >
            Go to Dashboard
          </Button>
        </Paper>
      )}

      {/* Clear All Confirmation Dialog */}
      <Dialog
        open={clearDialogOpen}
        onClose={() => setClearDialogOpen(false)}
        aria-labelledby="clear-history-dialog-title"
        aria-describedby="clear-history-dialog-description"
      >
        <DialogTitle id="clear-history-dialog-title" sx={{ fontWeight: 700 }}>
          Clear All Search History?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="clear-history-dialog-description">
            This action will permanently delete all {historyList.length} saved cities from your search history. You cannot undo this action.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button
            onClick={() => setClearDialogOpen(false)}
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            id="confirm-clear-history-button"
            onClick={handleConfirmClearAll}
            variant="contained"
            color="error"
            sx={{ borderRadius: 2, fontWeight: 700 }}
          >
            Clear All
          </Button>
        </DialogActions>
      </Dialog>

      {/* Toast Notification */}
      <Snackbar
        open={Boolean(toastMessage)}
        autoHideDuration={3000}
        onClose={() => setToastMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setToastMessage('')} sx={{ borderRadius: 3 }}>
          {toastMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default History;
