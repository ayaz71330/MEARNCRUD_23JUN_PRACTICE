import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';

const NotFound = () => (
  <Box sx={{ textAlign: 'center', py: 10 }}>
    <Typography variant="h1" fontWeight={800} color="primary.main" sx={{ fontSize: { xs: '6rem', md: '10rem' } }}>404</Typography>
    <Typography variant="h4" fontWeight={600} gutterBottom>Page Not Found</Typography>
    <Typography color="text.secondary" sx={{ mb: 4 }}>The page you're looking for doesn't exist or has been moved.</Typography>
    <Button component={Link} to="/" variant="contained" size="large" startIcon={<HomeIcon />}>Back to Home</Button>
  </Box>
);

export default NotFound;
