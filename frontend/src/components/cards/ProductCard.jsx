import { Card, CardMedia, CardContent, CardActions, Typography, Button, IconButton, Box, Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice';
import { addToWishlist, removeFromWishlist } from '../../features/wishlist/wishlistSlice';
import { showSnackbar } from '../../features/admin/uiSlice';
import RatingStars, { DiscountBadge } from '../common/RatingStars';
import { formatPrice } from '../../utils';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const inWishlist = wishlistItems.some((i) => i.productId === product._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      slug: product.slug,
    }));
    dispatch(showSnackbar({ message: 'Added to cart!', severity: 'success' }));
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (inWishlist) {
      dispatch(removeFromWishlist(product._id));
    } else {
      dispatch(addToWishlist({ productId: product._id, name: product.name, price: product.price, image: product.images[0], slug: product.slug }));
      dispatch(showSnackbar({ message: 'Added to wishlist!', severity: 'success' }));
    }
  };

  return (
    <Card
      component={Link}
      to={`/products/${product.slug}`}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        textDecoration: 'none',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia component="img" height="200" image={product.images[0]} alt={product.name} sx={{ objectFit: 'cover' }} />
        <Box sx={{ position: 'absolute', top: 8, left: 8, display: 'flex', gap: 0.5 }}>
          {product.newArrival && <Chip label="New" size="small" color="primary" />}
          {product.bestSeller && <Chip label="Best Seller" size="small" color="secondary" />}
        </Box>
        <IconButton
          onClick={handleWishlist}
          sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'background.paper', '&:hover': { bgcolor: 'background.paper' } }}
          size="small"
        >
          {inWishlist ? <FavoriteIcon color="error" fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </IconButton>
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="caption" color="text.secondary">{product.categoryName}</Typography>
        <Typography variant="subtitle1" fontWeight={600} noWrap>{product.name}</Typography>
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
          <Typography variant="h6" color="primary.main" fontWeight={700}>{formatPrice(product.price)}</Typography>
          {product.comparePrice > product.price && (
            <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
              {formatPrice(product.comparePrice)}
            </Typography>
          )}
          <DiscountBadge price={product.price} comparePrice={product.comparePrice} />
        </Box>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button fullWidth variant="contained" startIcon={<ShoppingCartIcon />} onClick={handleAddToCart} size="small">
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
