import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Box, Paper, Typography, TextField, Button, Alert, Divider, Link as MuiLink } from '@mui/material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useLoginMutation } from '../../api/apiSlice';
import { loginStart, loginSuccess, loginFailure } from '../../features/auth/authSlice';
import { DEMO_CREDENTIALS } from '../../constants';

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Min 6 characters').required('Password is required'),
});

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const from = location.state?.from?.pathname || '/';

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    dispatch(loginStart());
    try {
      const result = await login(data).unwrap();
      dispatch(loginSuccess(result));
      navigate(result.user.role === 'admin' ? '/admin' : from);
    } catch (err) {
      dispatch(loginFailure(err.message || 'Login failed'));
    }
  };

  const fillDemo = (type) => {
    const creds = DEMO_CREDENTIALS[type];
    document.querySelector('[name=email]').value = creds.email;
    document.querySelector('[name=password]').value = creds.password;
  };

  return (
    <Box sx={{ maxWidth: 440, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>Welcome Back</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Sign in to your account</Typography>

        <Alert severity="info" sx={{ mb: 2 }}>
          Demo: user@gmail.com / 123456 | admin@gmail.com / admin123
        </Alert>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <TextField fullWidth label="Email" margin="normal" {...register('email')} error={!!errors.email} helperText={errors.email?.message} />
          <TextField fullWidth label="Password" type="password" margin="normal" {...register('password')} error={!!errors.password} helperText={errors.password?.message} />
          <Box sx={{ textAlign: 'right' }}>
            <MuiLink component={Link} to="/forgot-password" variant="body2">Forgot password?</MuiLink>
          </Box>
          <Button fullWidth type="submit" variant="contained" size="large" sx={{ mt: 2 }} disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </Box>

        <Divider sx={{ my: 3 }} />
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <Button variant="outlined" size="small" onClick={() => fillDemo('user')}>Fill User</Button>
          <Button variant="outlined" size="small" onClick={() => fillDemo('admin')}>Fill Admin</Button>
        </Box>
        <Typography textAlign="center">
          Don't have an account? <MuiLink component={Link} to="/register">Register</MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
