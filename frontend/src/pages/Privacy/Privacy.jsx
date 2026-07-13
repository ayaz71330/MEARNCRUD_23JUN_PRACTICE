import { Box, Typography } from '@mui/material';

const Privacy = () => (
  <Box sx={{ maxWidth: 800 }}>
    <Typography variant="h3" fontWeight={800} gutterBottom>Privacy Policy</Typography>
    <Typography paragraph>Last updated: June 2024</Typography>
    {[
      { t: 'Information We Collect', c: 'We collect information you provide directly, such as name, email, shipping address, and payment details when you create an account or place an order.' },
      { t: 'How We Use Your Information', c: 'Your information is used to process orders, communicate with you, improve our services, and send promotional materials (with your consent).' },
      { t: 'Data Security', c: 'We implement industry-standard security measures to protect your personal information. All payment data is encrypted and processed securely.' },
      { t: 'Cookies', c: 'We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can manage cookie preferences in your browser settings.' },
      { t: 'Contact', c: 'For privacy-related inquiries, contact us at privacy@shopverse.com.' },
    ].map((s) => (
      <Box key={s.t} sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>{s.t}</Typography>
        <Typography color="text.secondary">{s.c}</Typography>
      </Box>
    ))}
  </Box>
);

export default Privacy;
