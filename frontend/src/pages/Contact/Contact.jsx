import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Box, Typography, Grid, TextField, Button, Paper, Alert } from '@mui/material';
import { useState } from 'react';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  subject: yup.string().required('Subject is required'),
  message: yup.string().required('Message is required').min(10, 'Min 10 characters'),
});

const Contact = () => {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = () => {
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <Box>
      <Typography variant="h3" fontWeight={800} gutterBottom>Contact Us</Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3 }}>
            {[{ icon: <EmailIcon />, t: 'Email', v: 'support@shopverse.com' }, { icon: <PhoneIcon />, t: 'Phone', v: '+1 (555) 123-4567' }, { icon: <LocationOnIcon />, t: 'Address', v: '123 Commerce St, New York, NY 10001' }].map((c) => (
              <Box key={c.t} sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <Box sx={{ color: 'primary.main' }}>{c.icon}</Box>
                <Box><Typography fontWeight={600}>{c.t}</Typography><Typography color="text.secondary">{c.v}</Typography></Box>
              </Box>
            ))}
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3 }}>
            {sent && <Alert severity="success" sx={{ mb: 2 }}>Message sent successfully! We'll get back to you soon.</Alert>}
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}><TextField fullWidth label="Name" {...register('name')} error={!!errors.name} helperText={errors.name?.message} /></Grid>
                <Grid item xs={12} sm={6}><TextField fullWidth label="Email" {...register('email')} error={!!errors.email} helperText={errors.email?.message} /></Grid>
                <Grid item xs={12}><TextField fullWidth label="Subject" {...register('subject')} error={!!errors.subject} helperText={errors.subject?.message} /></Grid>
                <Grid item xs={12}><TextField fullWidth label="Message" multiline rows={4} {...register('message')} error={!!errors.message} helperText={errors.message?.message} /></Grid>
              </Grid>
              <Button type="submit" variant="contained" size="large" sx={{ mt: 2 }}>Send Message</Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Contact;
