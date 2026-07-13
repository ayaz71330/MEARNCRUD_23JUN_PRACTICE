import { Box, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqs = [
  { q: 'How do I track my order?', a: 'Once your order ships, you will receive an email with a tracking number. You can also view order status in your account under "My Orders".' },
  { q: 'What is your return policy?', a: 'We offer a 30-day return policy for most items. Products must be unused and in original packaging. Contact support to initiate a return.' },
  { q: 'Do you offer free shipping?', a: 'Yes! Free standard shipping on all orders over $100. Express shipping options are available at checkout.' },
  { q: 'How can I apply a coupon code?', a: 'Enter your coupon code in the cart page before proceeding to checkout. Click "Apply" to see the discount reflected in your total.' },
  { q: 'How do I change my password?', a: 'Go to your Profile page, select the "Change Password" tab, and follow the instructions to update your password.' },
  { q: 'What payment methods do you accept?', a: 'We accept credit/debit cards, PayPal, and Cash on Delivery for eligible orders.' },
];

const FAQ = () => (
  <Box sx={{ maxWidth: 800, mx: 'auto' }}>
    <Typography variant="h3" fontWeight={800} gutterBottom>Frequently Asked Questions</Typography>
    {faqs.map((faq, i) => (
      <Accordion key={i} defaultExpanded={i === 0}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography fontWeight={600}>{faq.q}</Typography></AccordionSummary>
        <AccordionDetails><Typography color="text.secondary">{faq.a}</Typography></AccordionDetails>
      </Accordion>
    ))}
  </Box>
);

export default FAQ;
