import React from 'react';
import { Box, Card, CardContent, Grid, Skeleton, Typography, CircularProgress } from '@mui/material';

export const LoadingSkeleton = ({ message = 'Fetching weather data...' }) => {
  return (
    <Box sx={{ width: '100%', my: 3 }}>
      {/* Loading banner */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          mb: 3,
          p: 2,
          borderRadius: 3,
          backgroundColor: 'background.subtle',
        }}
      >
        <CircularProgress size={24} thickness={4} color="primary" />
        <Typography variant="body1" fontWeight={600} color="text.secondary">
          {message}
        </Typography>
      </Box>

      {/* Hero Weather Card Skeleton */}
      <Card
        sx={{
          mb: 3,
          p: { xs: 2, sm: 4 },
          borderRadius: 4,
          minHeight: 220,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ flex: 1, minWidth: 200 }}>
            <Skeleton variant="text" width="60%" height={50} />
            <Skeleton variant="text" width="40%" height={30} />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
              <Skeleton variant="text" width={140} height={80} />
              <Skeleton variant="rectangular" width={70} height={70} sx={{ borderRadius: 3 }} />
            </Box>
          </Box>
          <Box sx={{ minWidth: 150 }}>
            <Skeleton variant="rounded" width={140} height={36} sx={{ mb: 1, borderRadius: 2 }} />
            <Skeleton variant="text" width={120} height={25} />
            <Skeleton variant="text" width={100} height={25} />
          </Box>
        </Box>
      </Card>

      {/* Grid Metrics Skeletons */}
      <Grid container spacing={2}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item}>
            <Card sx={{ p: 2.5, borderRadius: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Skeleton variant="circular" width={36} height={36} />
                <Skeleton variant="text" width="60%" height={24} />
              </Box>
              <Skeleton variant="text" width="80%" height={38} />
              <Skeleton variant="text" width="40%" height={20} />
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default LoadingSkeleton;
