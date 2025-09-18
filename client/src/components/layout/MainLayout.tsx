import React, { useState } from 'react';
import {AppBar,Box,Drawer,List,ListItem,ListItemButton,ListItemIcon,ListItemText,Toolbar,Typography,InputBase,Avatar,IconButton,Breadcrumbs,Link as MuiLink, Menu,MenuItem,} from '@mui/material';
import { Home as HomeIcon,Receipt as ReceiptIcon,Assessment as AssessmentIcon,Menu as MenuIcon,Search as SearchIcon,NotificationsNone as NotificationsIcon,Settings as SettingsIcon,Brightness4 as ThemeIcon,Logout as LogoutIcon,} from '@mui/icons-material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useAppDispatch } from '../../hooks/redux';
import { logout } from '../../store/slices/authSlice';

const drawerWidth = 240;

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleClose();
  };

  const menuItems = [
    { text: 'Home', icon: <HomeIcon />, path: '#' },
    { text: 'Invoices', icon: <ReceiptIcon />, path: '/invoices' },
    { text: 'Bills', icon: <ReceiptIcon />, path: '#' },
    { text: 'Expenses', icon: <ReceiptIcon />, path: '#' },
    { text: 'Reports', icon: <AssessmentIcon />, path: '#' },
  ];

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            borderRight: 'none',
            background: 'linear-gradient(180deg, #eef2ff 0%, #f3e8ff 100%)',
          },
        }}
      >
        <Toolbar sx={{ p: '16px !important' }}>
          <Box
            sx={{
              width: '100%',
              py: 1.5,
              bgcolor: 'white',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="h6" fontWeight="bold" color="primary">
              LOGO
            </Typography>
          </Box>
        </Toolbar>
        <Typography variant="caption" sx={{ px: 4, py: 1, color: 'text.secondary' }}>
          Menu
        </Typography>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ px: 2 }}>
              <ListItemButton
                component={RouterLink}
                to={item.path}
                selected={location.pathname.startsWith(item.path) && item.path !== '#'}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    color: 'primary.main',
                    '& .MuiListItemIcon-root': {
                      color: 'primary.main',
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: '#f9fafb',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <AppBar
          position="static"
          elevation={0}
          sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid #e0e0e0' }}
        >
          <Toolbar>
            <IconButton color="inherit">
              <MenuIcon />
            </IconButton>
            <Breadcrumbs aria-label="breadcrumb" sx={{ ml: 2, flexGrow: 1 }}>
              <MuiLink component={RouterLink} underline="hover" color="inherit" to="#">
                Home
              </MuiLink>
              <Typography color="text.primary">Invoices</Typography>
            </Breadcrumbs>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                bgcolor: '#f3f4f6',
                borderRadius: 2,
                p: '2px 12px',
              }}
            >
              <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
              <InputBase placeholder="Search…" />
            </Box>
            <IconButton color="inherit" sx={{ ml: 1 }}>
              <NotificationsIcon />
            </IconButton>
            <IconButton color="inherit">
              <SettingsIcon />
            </IconButton>
            <IconButton color="inherit">
              <ThemeIcon />
            </IconButton>
            <IconButton onClick={handleMenu} sx={{ p: 0, ml: 1 }}>
              <Avatar sx={{ width: 32, height: 32 }} src="/path/to/avatar.jpg" />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Logout</ListItemText>
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>
        <Box sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default MainLayout;