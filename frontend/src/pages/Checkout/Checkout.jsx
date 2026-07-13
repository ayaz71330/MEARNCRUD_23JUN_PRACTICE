import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Box, Typography, Grid, TextField, Button, Paper, Divider, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useCreateOrderMutation } from '../../api/apiSlice';
import { clearCart, selectCartTotal } from '../../features/cart/cartSlice';
import { addOrder } from '../../features/orders/orderSlice';
import { showSnackbar } from '../../features/admin/uiSlice';
import { formatPrice } from '../../utils';

const schema = yup.object({
  street: yup.string().required('Street is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  zipCode: yup.string().required('Zip code is required'),
  country: yup.string().required('Country is required'),
  paymentMethod: yup.string().required('Payment method is required'),
});

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const { user } = useSelector((state) => state.auth);
  const { subtotal, discount, total } = useSelector(selectCartTotal);
  const [createOrder, { isLoading }] = useCreateOrderMutation();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { country: 'USA', paymentMethod: 'credit_card' },
  });

  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = (subtotal - discount) * 0.08;
  const orderTotal = total + shipping + tax;

  const onSubmit = async (data) => {
    try {
      const orderData = {
        userId: user._id,
        items: items.map((i) => ({ productId: i.productId, name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
        subtotal, shipping, tax, total: orderTotal,
        paymentMethod: data.paymentMethod,
        shippingAddress: { street: data.street, city: data.city, state: data.state, zipCode: data.zipCode, country: data.country },
      };
      const result = await createOrder(orderData).unwrap();
      dispatch(addOrder(result.data));
      dispatch(clearCart());
      dispatch(showSnackbar({ message: 'Order placed successfully!', severity: 'success' }));
      navigate('/orders');
    } catch {
      dispatch(showSnackbar({ message: 'Failed to place order', severity: 'error' }));
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>Checkout</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>Shipping Address</Typography>
            <Box component="form" id="checkout-form" onSubmit={handleSubmit(onSubmit)}>
              <TextField fullWidth label="Street Address" margin="normal" {...register('street')} error={!!errors.street} helperText={errors.street?.message} />
              <Grid container spacing={2}>
                <Grid item xs={6}><TextField fullWidth label="City" {...register('city')} error={!!errors.city} helperText={errors.city?.message} /></Grid>
                <Grid item xs={6}><TextField fullWidth label="State" {...register('state')} error={!!errors.state} helperText={errors.state?.message} /></Grid>
                <Grid item xs={6}><TextField fullWidth label="Zip Code" {...register('zipCode')} error={!!errors.zipCode} helperText={errors.zipCode?.message} /></Grid>
                <Grid item xs={6}><TextField fullWidth label="Country" {...register('country')} error={!!errors.country} helperText={errors.country?.message} /></Grid>
              </Grid>
              <FormControl fullWidth sx={{ mt: 2 }}>
                <InputLabel>Payment Method</InputLabel>
                <Select {...register('paymentMethod')} defaultValue="credit_card" label="Payment Method">
                  <MenuItem value="credit_card">Credit Card</MenuItem>
                  <MenuItem value="paypal">PayPal</MenuItem>
                  <MenuItem value="cod">Cash on Delivery</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, position: 'sticky', top: 80 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>Order Summary ({items.length} items)</Typography>
            {items.map((item) => (
              <Box key={item.productId} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">{item.name} x{item.quantity}</Typography>
                <Typography variant="body2">{formatPrice(item.price * item.quantity)}</Typography>
              </Box>
            ))}
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}><Typography>Subtotal</Typography><Typography>{formatPrice(subtotal)}</Typography></Box>
            {discount > 0 && <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}><Typography color="success.main">Discount</Typography><Typography color="success.main">-{formatPrice(discount)}</Typography></Box>}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}><Typography>Shipping</Typography><Typography>{shipping === 0 ? 'Free' : formatPrice(shipping)}</Typography></Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}><Typography>Tax</Typography><Typography>{formatPrice(tax)}</Typography></Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}><Typography variant="h6" fontWeight={700}>Total</Typography><Typography variant="h6" fontWeight={700} color="primary.main">{formatPrice(orderTotal)}</Typography></Box>
            <Button fullWidth variant="contained" size="large" type="submit" form="checkout-form" disabled={isLoading}>
              {isLoading ? 'Placing Order...' : 'Place Order'}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Checkout;
