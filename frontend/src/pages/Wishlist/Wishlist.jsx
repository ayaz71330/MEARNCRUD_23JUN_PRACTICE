import { Box, Typography, Grid, IconButton, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { removeFromWishlist } from '../../features/wishlist/wishlistSlice';
import { addToCart } from '../../features/cart/cartSlice';
import { showSnackbar } from '../../features/admin/uiSlice';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice } from '../../utils';

const Wishlist = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.wishlist.items);

  if (items.length === 0) {
    return <EmptyState title="Your wishlist is empty" description="Save items you love for later." />;
  }

  const handleMoveToCart = (item) => {
    dispatch(addToCart({ ...item, quantity: 1 }));
    dispatch(removeFromWishlist(item.productId));
    dispatch(showSnackbar({ message: 'Moved to cart!', severity: 'success' }));
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>My Wishlist</Typography>
      <Grid container spacing={3}>
        {items.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.productId}>
            <Box sx={{ display: 'flex', gap: 2, p: 2, border: 1, borderColor: 'divider', borderRadius: 2 }}>
              <Box component="img" src={item.image} alt={item.name} sx={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 1 }} />
              <Box sx={{ flex: 1 }}>
                <Typography component={Link} to={`/products/${item.slug}`} fontWeight={600} sx={{ textDecoration: 'none', color: 'inherit' }}>{item.name}</Typography>
                <Typography color="primary.main" fontWeight={700} sx={{ my: 1 }}>{formatPrice(item.price)}</Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button size="small" variant="contained" startIcon={<ShoppingCartIcon />} onClick={() => handleMoveToCart(item)}>Add to Cart</Button>
                  <IconButton size="small" color="error" onClick={() => dispatch(removeFromWishlist(item.productId))}><DeleteIcon /></IconButton>
                </Box>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Wishlist;
