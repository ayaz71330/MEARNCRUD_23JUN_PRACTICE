import { Box, Container, Grid, Typography, Link as MuiLink, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import { APP_NAME } from '../../constants';

const Footer = () => (
  <Box component="footer" sx={{ bgcolor: 'grey.900', color: 'grey.300', py: 6, mt: 'auto' }}>
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        <Grid item xs={12} sm={4}>
          <Typography variant="h6" color="white" fontWeight={800} gutterBottom>{APP_NAME}</Typography>
          <Typography variant="body2">Your ultimate shopping destination. Quality products, great prices, fast delivery.</Typography>
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            <IconButton color="inherit" size="small"><FacebookIcon /></IconButton>
            <IconButton color="inherit" size="small"><TwitterIcon /></IconButton>
            <IconButton color="inherit" size="small"><InstagramIcon /></IconButton>
          </Box>
        </Grid>
        <Grid item xs={6} sm={2}>
          <Typography variant="subtitle2" color="white" gutterBottom>Shop</Typography>
          {['Products', 'Categories', 'New Arrivals', 'Best Sellers'].map((item) => (
            <MuiLink key={item} component={Link} to="/products" display="block" color="inherit" underline="hover" sx={{ mb: 0.5, fontSize: 14 }}>
              {item}
            </MuiLink>
          ))}
        </Grid>
        <Grid item xs={6} sm={2}>
          <Typography variant="subtitle2" color="white" gutterBottom>Support</Typography>
          {[{ l: 'FAQ', p: '/faq' }, { l: 'Contact Us', p: '/contact' }, { l: 'About Us', p: '/about' }].map((item) => (
            <MuiLink key={item.p} component={Link} to={item.p} display="block" color="inherit" underline="hover" sx={{ mb: 0.5, fontSize: 14 }}>
              {item.l}
            </MuiLink>
          ))}
        </Grid>
        <Grid item xs={6} sm={2}>
          <Typography variant="subtitle2" color="white" gutterBottom>Legal</Typography>
          {[{ l: 'Privacy Policy', p: '/privacy' }, { l: 'Terms & Conditions', p: '/terms' }].map((item) => (
            <MuiLink key={item.p} component={Link} to={item.p} display="block" color="inherit" underline="hover" sx={{ mb: 0.5, fontSize: 14 }}>
              {item.l}
            </MuiLink>
          ))}
        </Grid>
        <Grid item xs={6} sm={2}>
          <Typography variant="subtitle2" color="white" gutterBottom>Account</Typography>
          {[{ l: 'Login', p: '/login' }, { l: 'Register', p: '/register' }, { l: 'My Orders', p: '/orders' }].map((item) => (
            <MuiLink key={item.p} component={Link} to={item.p} display="block" color="inherit" underline="hover" sx={{ mb: 0.5, fontSize: 14 }}>
              {item.l}
            </MuiLink>
          ))}
        </Grid>
      </Grid>
      <Typography variant="body2" sx={{ mt: 4, textAlign: 'center', color: 'grey.500' }}>
        © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
      </Typography>
    </Container>
  </Box>
);

export default Footer;
