import React from 'react';
import { Container, Box, Typography, Button, Paper, useTheme } from '@mui/material';
import { Home as HomeIcon, Error as ErrorOutlineIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const NotFound = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
      <Paper
        elevation={0}
        sx={{
          p: 6,
          borderRadius: 4,
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor:
            theme.palette.mode === 'dark'
              ? 'rgba(17, 24, 39, 0.6)'
              : '#ffffff',
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            mx: 'auto',
            mb: 3,
            borderRadius: '50%',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ef4444',
          }}
        >
          <ErrorOutlineIcon sx={{ fontSize: 44 }} />
        </Box>

        <Typography variant="h3" fontWeight={800} gutterBottom>
          404 - Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          The weather page you are looking for does not exist or has been moved.
        </Typography>

        <Button
          variant="contained"
          color="primary"
          size="large"
          startIcon={<HomeIcon />}
          onClick={() => navigate('/dashboard')}
          sx={{ borderRadius: 2.5, px: 4, fontWeight: 700 }}
        >
          Return to Dashboard
        </Button>
      </Paper>
    </Container>
  );
};

export default NotFound;
