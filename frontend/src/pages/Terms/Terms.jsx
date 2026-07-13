import { Box, Typography } from '@mui/material';

const Terms = () => (
  <Box sx={{ maxWidth: 800 }}>
    <Typography variant="h3" fontWeight={800} gutterBottom>Terms & Conditions</Typography>
    <Typography paragraph>Last updated: June 2024</Typography>
    {[
      { t: 'Acceptance of Terms', c: 'By accessing and using ShopVerse, you accept and agree to be bound by these Terms and Conditions.' },
      { t: 'Products and Pricing', c: 'All products are subject to availability. We reserve the right to modify prices without prior notice. Prices displayed include applicable taxes unless stated otherwise.' },
      { t: 'Orders and Payment', c: 'Placing an order constitutes an offer to purchase. We reserve the right to refuse or cancel orders. Payment must be received before order processing.' },
      { t: 'Shipping and Delivery', c: 'Delivery times are estimates and not guaranteed. Risk of loss passes to you upon delivery to the carrier.' },
      { t: 'Limitation of Liability', c: 'ShopVerse shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services.' },
    ].map((s) => (
      <Box key={s.t} sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>{s.t}</Typography>
        <Typography color="text.secondary">{s.c}</Typography>
      </Box>
    ))}
  </Box>
);

export default Terms;
