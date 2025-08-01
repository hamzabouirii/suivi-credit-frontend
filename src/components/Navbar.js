// src/components/Navbar.js
import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Button, 
  Box, 
  useMediaQuery,
  IconButton,
  Menu,
  MenuItem
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import logo from '../assets/banque-populaire-logo.svg'; // Adjust path to your logo

function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const BanqueLogo = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
      <img 
        src={logo} 
        alt="Banque Populaire" 
        style={{ 
          height: '40px', 
          width: 'auto',
          marginRight: '8px',
          objectFit: 'contain'
        }} 
      />
    </Box>
  );

  const navItems = [
    { label: 'Accueil', path: '/' },
    { label: 'Gestion Agents', path: '/agents' },
    { label: 'Gestion Clients', path: '/clients' },
    { label: 'Gestion Credits', path: '/credits' },
  ];

  return (
    <AppBar 
      position="static"
      sx={{
        backgroundColor: '#ff9913',
        boxShadow: '0 4px 12px rgba(255,107,53,0.3)',
        margin: 0,
        padding: 0,
        width: '100%',
        top: 0,
        left: 0,
        right: 0,
        position: 'relative',
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: '64px',
          px: 3,
          py: 0,
        }}
      >
        <BanqueLogo />
        
        <Box sx={{ flexGrow: 1 }} />

        {!isMobile ? (
          <Box sx={{ display: 'flex', gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                color="inherit"
                component={Link}
                to={item.path}
                sx={{
                  fontWeight: 600,
                  px: 2,
                  py: 1,
                  borderRadius: '20px',
                  '&:hover': {
                    backgroundColor: 'white',
                    color: '#ff9913'
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        ) : (
          <>
            <IconButton color="inherit" onClick={handleMenuOpen}>
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              sx={{ '& .MuiPaper-root': { mt: 1, borderRadius: 2 } }}
            >
              {navItems.map((item) => (
                <MenuItem
                  key={item.path}
                  component={Link}
                  to={item.path}
                  onClick={handleMenuClose}
                  sx={{ fontWeight: 600, px: 3 }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
