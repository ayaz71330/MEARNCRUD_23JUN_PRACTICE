import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Box, Paper, Typography, TextField, Button, Alert, Link as MuiLink } from '@mui/material';
import { Link } from 'react-router-dom';
import { useForgotPasswordMutation } from '../../api/apiSlice';

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
});

const ForgotPassword = () => {
  const [submitted, setSubmitted] = useState(false);
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    try {
      await forgotPassword(data).unwrap();
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <Box sx={{ maxWidth: 440, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>Forgot Password</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Enter your email to receive a reset link</Typography>

        {submitted ? (
          <Alert severity="success">If an account exists with that email, a reset link has been sent.</Alert>
        ) : (
          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <TextField fullWidth label="Email" margin="normal" {...register('email')} error={!!errors.email} helperText={errors.email?.message} />
            <Button fullWidth type="submit" variant="contained" size="large" sx={{ mt: 2 }} disabled={isLoading}>
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </Button>
          </Box>
        )}

        <Typography textAlign="center" sx={{ mt: 3 }}>
          <MuiLink component={Link} to="/login">Back to Login</MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
};

export default ForgotPassword;
