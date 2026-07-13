import { AppBar, Toolbar, Typography, Button, IconButton, Badge, Box, InputBase, Menu, MenuItem, Avatar, Drawer, List, ListItem, ListItemText, Divider } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import MenuIcon from '@mui/icons-material/Menu';
import PersonIcon from '@mui/icons-material/Person';
import { logout } from '../../features/auth/authSlice';
import { selectCartTotal } from '../../features/cart/cartSlice';
import { APP_NAME } from '../../constants';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { itemCount } = useSelector(selectCartTotal);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleLogout = () => {
    dispatch(logout());
    setAnchorEl(null);
    navigate('/');
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <AppBar position="sticky" color="default" elevation={1} sx={{ bgcolor: 'background.paper' }}>
        <Toolbar sx={{ gap: 2 }}>
          <IconButton edge="start" sx={{ display: { md: 'none' } }} onClick={() => setMobileOpen(true)}>
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ fontWeight: 800, color: 'primary.main', textDecoration: 'none', mr: 2 }}
          >
            {APP_NAME}
          </Typography>

          <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {navLinks.map((link) => (
              <Button key={link.path} component={Link} to={link.path} color="inherit">
                {link.label}
              </Button>
            ))}
          </Box>

          <Box component="form" onSubmit={handleSearch} sx={{ flexGrow: 1, maxWidth: 400, display: { xs: 'none', sm: 'flex' }, alignItems: 'center', bgcolor: 'grey.100', borderRadius: 2, px: 2, py: 0.5 }}>
            <SearchIcon color="action" fontSize="small" />
            <InputBase placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} sx={{ ml: 1, flex: 1 }} />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconButton component={Link} to="/wishlist" color="inherit">
              <Badge badgeContent={wishlistCount} color="error"><FavoriteIcon /></Badge>
            </IconButton>
            <IconButton component={Link} to="/cart" color="inherit">
              <Badge badgeContent={itemCount} color="error"><ShoppingCartIcon /></Badge>
            </IconButton>

            {isAuthenticated ? (
              <>
                <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                  <Avatar src={user?.avatar} sx={{ width: 32, height: 32 }}>{user?.name?.[0]}</Avatar>
                </IconButton>
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                  <MenuItem onClick={() => { navigate('/profile'); setAnchorEl(null); }}>Profile</MenuItem>
                  <MenuItem onClick={() => { navigate('/orders'); setAnchorEl(null); }}>Orders</MenuItem>
                  {user?.role === 'admin' && (
                    <MenuItem onClick={() => { navigate('/admin'); setAnchorEl(null); }}>Admin Panel</MenuItem>
                  )}
                  <Divider />
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </>
            ) : (
              <Button component={Link} to="/login" variant="contained" startIcon={<PersonIcon />} size="small">
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Box sx={{ width: 250, pt: 2 }}>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.path} component={Link} to={link.path} onClick={() => setMobileOpen(false)}>
                <ListItemText primary={link.label} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Header;
