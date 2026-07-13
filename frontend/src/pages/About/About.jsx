import { Box, Typography, Grid, Paper } from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import VerifiedIcon from '@mui/icons-material/Verified';

const features = [
  { icon: <StorefrontIcon sx={{ fontSize: 40 }} />, title: 'Wide Selection', desc: 'Thousands of products across multiple categories.' },
  { icon: <LocalShippingIcon sx={{ fontSize: 40 }} />, title: 'Fast Delivery', desc: 'Free shipping on orders over $100. Express options available.' },
  { icon: <SupportAgentIcon sx={{ fontSize: 40 }} />, title: '24/7 Support', desc: 'Our customer support team is always here to help.' },
  { icon: <VerifiedIcon sx={{ fontSize: 40 }} />, title: 'Quality Guarantee', desc: 'All products are verified for quality and authenticity.' },
];

const About = () => (
  <Box>
    <Typography variant="h3" fontWeight={800} gutterBottom>About ShopVerse</Typography>
    <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 700 }}>
      ShopVerse is your one-stop destination for quality products at unbeatable prices. Founded in 2020, we've grown to serve thousands of happy customers worldwide.
    </Typography>
    <Grid container spacing={3}>
      {features.map((f) => (
        <Grid item xs={12} sm={6} md={3} key={f.title}>
          <Paper sx={{ p: 3, textAlign: 'center', height: '100%' }}>
            <Box sx={{ color: 'primary.main', mb: 2 }}>{f.icon}</Box>
            <Typography variant="h6" fontWeight={600} gutterBottom>{f.title}</Typography>
            <Typography color="text.secondary">{f.desc}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default About;
