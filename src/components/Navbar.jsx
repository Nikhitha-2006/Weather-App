import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Chip,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
  useTheme,
  useMediaQuery,
  Avatar,
} from '@mui/material';
import {
  WbSunny as SunIcon,
  NightsStay as MoonIcon,
  Dashboard as DashboardIcon,
  History as HistoryIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  Thunderstorm as WeatherAppIcon,
  AccountCircle as AccountIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeModeContext';

export const Navbar = ({ onLogoutNotify }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logoutUser } = useAuth();
  const { mode, toggleTheme } = useThemeMode();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleNav = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    logoutUser();
    if (onLogoutNotify) {
      onLogoutNotify('Logged out successfully.');
    }
    navigate('/login', { replace: true });
  };

  const navLinks = [
    { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon fontSize="small" /> },
    { label: 'Search History', path: '/history', icon: <HistoryIcon fontSize="small" /> },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor:
          theme.palette.mode === 'dark'
            ? 'rgba(17, 24, 39, 0.85)'
            : 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.primary,
        zIndex: theme.zIndex.drawer + 1,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
          {/* Brand Logo */}
          <Box
            onClick={() => handleNav('/dashboard')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(2, 132, 199, 0.35)',
              }}
            >
              <WeatherAppIcon sx={{ color: '#ffffff', fontSize: 24 }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  lineHeight: 1.1,
                  background:
                    theme.palette.mode === 'dark'
                      ? 'linear-gradient(90deg, #ffffff 0%, #38bdf8 100%)'
                      : 'linear-gradient(90deg, #0284c7 0%, #0369a1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                WeatherNow
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.7rem',
                  color: theme.palette.text.secondary,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}
              >
                Forecast & Analytics
              </Typography>
            </Box>
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Button
                    key={link.path}
                    onClick={() => handleNav(link.path)}
                    startIcon={link.icon}
                    variant={isActive ? 'contained' : 'text'}
                    color={isActive ? 'primary' : 'inherit'}
                    sx={{
                      fontWeight: isActive ? 700 : 500,
                      borderRadius: '10px',
                      px: 2,
                      py: 0.8,
                      backgroundColor: isActive
                        ? undefined
                        : 'transparent',
                      '&:hover': {
                        backgroundColor:
                          theme.palette.mode === 'dark'
                            ? 'rgba(255, 255, 255, 0.06)'
                            : 'rgba(0, 0, 0, 0.04)',
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                );
              })}
            </Box>
          )}

          {/* User Controls & Theme Toggle */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 } }}>
            {/* Theme Toggle Button */}
            <Tooltip title={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} mode`}>
              <IconButton
                onClick={toggleTheme}
                color="inherit"
                aria-label="Toggle theme mode"
                sx={{
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '10px',
                  p: 1,
                }}
              >
                {mode === 'dark' ? (
                  <SunIcon sx={{ color: '#fbbf24', fontSize: 20 }} />
                ) : (
                  <MoonIcon sx={{ color: '#0284c7', fontSize: 20 }} />
                )}
              </IconButton>
            </Tooltip>

            {/* Desktop User Info & Logout */}
            {!isMobile && (
              <>
                {user && (
                  <Chip
                    avatar={
                      <Avatar
                        sx={{
                          bgcolor: theme.palette.primary.main,
                          color: '#fff',
                          width: 28,
                          height: 28,
                          fontSize: '0.8rem',
                          fontWeight: 700,
                        }}
                      >
                        {user.email ? user.email.charAt(0).toUpperCase() : 'U'}
                      </Avatar>
                    }
                    label={user.email}
                    variant="outlined"
                    sx={{
                      borderColor: theme.palette.divider,
                      fontWeight: 500,
                      maxWidth: 220,
                      '& .MuiChip-label': {
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      },
                    }}
                  />
                )}
                <Tooltip title="Log out">
                  <Button
                    onClick={handleLogout}
                    startIcon={<LogoutIcon />}
                    variant="outlined"
                    color="error"
                    size="small"
                    sx={{
                      borderRadius: '10px',
                      textTransform: 'none',
                      fontWeight: 600,
                      borderColor: 'rgba(239, 68, 68, 0.4)',
                      '&:hover': {
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.08)',
                      },
                    }}
                  >
                    Logout
                  </Button>
                </Tooltip>
              </>
            )}

            {/* Mobile Hamburger Menu */}
            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="Open mobile navigation menu"
                edge="end"
                onClick={handleDrawerToggle}
                sx={{
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '10px',
                  p: 1,
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor:
                theme.palette.mode === 'dark' ? '#111827' : '#ffffff',
              p: 2,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            WeatherNow
          </Typography>
          <IconButton onClick={handleDrawerToggle} aria-label="Close menu">
            <CloseIcon />
          </IconButton>
        </Box>

        {user && (
          <Box
            sx={{
              p: 2,
              mb: 2,
              borderRadius: 2,
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(255, 255, 255, 0.05)'
                  : 'rgba(0, 0, 0, 0.03)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                {user.email ? user.email.charAt(0).toUpperCase() : 'U'}
              </Avatar>
              <Box sx={{ overflow: 'hidden' }}>
                <Typography variant="body2" fontWeight={600} noWrap>
                  {user.name || 'User'}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap display="block">
                  {user.email}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}

        <Divider sx={{ my: 1 }} />

        <List>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <ListItem key={link.path} disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  onClick={() => handleNav(link.path)}
                  selected={isActive}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: isActive ? theme.palette.primary.main : 'transparent',
                    color: isActive ? '#ffffff' : 'inherit',
                    '&.Mui-selected': {
                      backgroundColor: theme.palette.primary.main,
                      color: '#ffffff',
                      '&:hover': {
                        backgroundColor: theme.palette.primary.dark,
                      },
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: isActive ? '#ffffff' : 'inherit', minWidth: 40 }}>
                    {link.icon}
                  </ListItemIcon>
                  <ListItemText primary={link.label} slotProps={{ primary: { fontWeight: 600 } }} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ mt: 'auto', pt: 2 }}>
          <Button
            fullWidth
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            variant="outlined"
            color="error"
            sx={{ borderRadius: 2 }}
          >
            Logout
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
