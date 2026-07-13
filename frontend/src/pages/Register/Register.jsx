import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Box, Paper, Typography, TextField, Button, Link as MuiLink } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useRegisterMutation } from '../../api/apiSlice';
import { loginSuccess } from '../../features/auth/authSlice';
import { showSnackbar } from '../../features/admin/uiSlice';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Min 6 characters').required('Password is required'),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match').required('Confirm password'),
});

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [registerUser, { isLoading }] = useRegisterMutation();

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    try {
      const { confirmPassword, ...userData } = data;
      const result = await registerUser(userData).unwrap();
      dispatch(loginSuccess(result));
      dispatch(showSnackbar({ message: 'Account created successfully!', severity: 'success' }));
      navigate('/');
    } catch (err) {
      dispatch(showSnackbar({ message: err.message || 'Registration failed', severity: 'error' }));
    }
  };

  return (
    <Box sx={{ maxWidth: 440, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>Create Account</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Join ShopVerse today</Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <TextField fullWidth label="Full Name" margin="normal" {...register('name')} error={!!errors.name} helperText={errors.name?.message} />
          <TextField fullWidth label="Email" margin="normal" {...register('email')} error={!!errors.email} helperText={errors.email?.message} />
          <TextField fullWidth label="Password" type="password" margin="normal" {...register('password')} error={!!errors.password} helperText={errors.password?.message} />
          <TextField fullWidth label="Confirm Password" type="password" margin="normal" {...register('confirmPassword')} error={!!errors.confirmPassword} helperText={errors.confirmPassword?.message} />
          <Button fullWidth type="submit" variant="contained" size="large" sx={{ mt: 2 }} disabled={isLoading}>
            {isLoading ? 'Creating...' : 'Create Account'}
          </Button>
        </Box>

        <Typography textAlign="center" sx={{ mt: 3 }}>
          Already have an account? <MuiLink component={Link} to="/login">Sign In</MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Register;
