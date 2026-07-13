import { useState } from 'react';
import { Box, Typography, Grid, IconButton, Button, TextField, Paper, Divider } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { removeFromCart, updateQuantity, applyCoupon, removeCoupon, selectCartTotal } from '../../features/cart/cartSlice';
import { useValidateCouponMutation } from '../../api/apiSlice';
import { showSnackbar } from '../../features/admin/uiSlice';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice } from '../../utils';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const coupon = useSelector((state) => state.cart.coupon);
  const { subtotal, discount, total } = useSelector(selectCartTotal);
  const [couponCode, setCouponCode] = useState('');
  const [validateCoupon] = useValidateCouponMutation();

  if (items.length === 0) {
    return <EmptyState title="Your cart is empty" description="Browse products and add items to your cart." />;
  }

  const handleApplyCoupon = async () => {
    try {
      const result = await validateCoupon({ code: couponCode, orderAmount: subtotal }).unwrap();
      dispatch(applyCoupon(result.data));
      dispatch(showSnackbar({ message: 'Coupon applied!', severity: 'success' }));
    } catch (err) {
      dispatch(showSnackbar({ message: err.message || 'Invalid coupon', severity: 'error' }));
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>Shopping Cart</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          {items.map((item) => (
            <Paper key={item.productId} sx={{ p: 2, mb: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
              <Box component="img" src={item.image} alt={item.name} sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1 }} />
              <Box sx={{ flex: 1 }}>
                <Typography component={Link} to={`/products/${item.slug}`} fontWeight={600} sx={{ textDecoration: 'none', color: 'inherit' }}>{item.name}</Typography>
                <Typography color="primary.main" fontWeight={700}>{formatPrice(item.price)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton size="small" onClick={() => dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity - 1 }))}><RemoveIcon /></IconButton>
                <Typography>{item.quantity}</Typography>
                <IconButton size="small" onClick={() => dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity + 1 }))}><AddIcon /></IconButton>
              </Box>
              <Typography fontWeight={700} sx={{ minWidth: 80, textAlign: 'right' }}>{formatPrice(item.price * item.quantity)}</Typography>
              <IconButton color="error" onClick={() => dispatch(removeFromCart(item.productId))}><DeleteIcon /></IconButton>
            </Paper>
          ))}
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 80 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>Order Summary</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}><Typography>Subtotal</Typography><Typography>{formatPrice(subtotal)}</Typography></Box>
            {discount > 0 && <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}><Typography color="success.main">Discount</Typography><Typography color="success.main">-{formatPrice(discount)}</Typography></Box>}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}><Typography>Shipping</Typography><Typography>{subtotal > 100 ? 'Free' : formatPrice(9.99)}</Typography></Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}><Typography variant="h6" fontWeight={700}>Total</Typography><Typography variant="h6" fontWeight={700} color="primary.main">{formatPrice(total + (subtotal > 100 ? 0 : 9.99))}</Typography></Box>

            {!coupon ? (
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <TextField size="small" placeholder="Coupon code" value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} sx={{ flex: 1 }} />
                <Button variant="outlined" onClick={handleApplyCoupon}>Apply</Button>
              </Box>
            ) : (
              <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" color="success.main">Coupon: {coupon.code}</Typography>
                <Button size="small" onClick={() => dispatch(removeCoupon())}>Remove</Button>
              </Box>
            )}

            <Button fullWidth variant="contained" size="large" onClick={() => navigate('/checkout')}>Proceed to Checkout</Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Cart;
