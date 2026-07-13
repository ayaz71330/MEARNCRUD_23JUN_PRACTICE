import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Grid, Typography, Button, IconButton, Chip, Divider, TextField, Rating } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useGetProductQuery, useGetReviewsQuery, useGetProductsQuery } from '../../api/apiSlice';
import { addToCart } from '../../features/cart/cartSlice';
import { addToWishlist, removeFromWishlist } from '../../features/wishlist/wishlistSlice';
import { showSnackbar } from '../../features/admin/uiSlice';
import ProductCard from '../../components/cards/ProductCard';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/common/ErrorState';
import { formatPrice, calculateDiscount } from '../../utils';

const ProductDetails = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { data, isLoading, error } = useGetProductQuery(slug);
  const product = data?.data;
  const { data: reviewsData } = useGetReviewsQuery(product?._id, { skip: !product?._id });
  const { data: relatedData } = useGetProductsQuery({ category: product?.category, limit: 4 }, { skip: !product?.category });

  const wishlistItems = useSelector((state) => state.wishlist.items);
  const inWishlist = wishlistItems.some((i) => i.productId === product?._id);

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error || !product) return <ErrorState message="Product not found" />;

  const discount = calculateDiscount(product.price, product.comparePrice);

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: product._id, name: product.name, price: product.price, image: product.images[0], slug: product.slug, quantity }));
    dispatch(showSnackbar({ message: 'Added to cart!', severity: 'success' }));
  };

  const handleWishlist = () => {
    if (inWishlist) {
      dispatch(removeFromWishlist(product._id));
    } else {
      dispatch(addToWishlist({ productId: product._id, name: product.name, price: product.price, image: product.images[0], slug: product.slug }));
      dispatch(showSnackbar({ message: 'Added to wishlist!', severity: 'success' }));
    }
  };

  const relatedProducts = relatedData?.data?.filter((p) => p._id !== product._id) || [];

  return (
    <Box>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box component="img" src={product.images[selectedImage]} alt={product.name} sx={{ width: '100%', borderRadius: 2, maxHeight: 450, objectFit: 'cover' }} />
          {product.images.length > 1 && (
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              {product.images.map((img, i) => (
                <Box key={i} component="img" src={img} onClick={() => setSelectedImage(i)}
                  sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, cursor: 'pointer', border: selectedImage === i ? 2 : 0, borderColor: 'primary.main' }} />
              ))}
            </Box>
          )}
        </Grid>

        <Grid item xs={12} md={6}>
          <Chip label={product.categoryName} size="small" sx={{ mb: 1 }} />
          <Typography variant="h4" fontWeight={700} gutterBottom>{product.name}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Rating value={product.rating} precision={0.1} readOnly size="small" />
            <Typography variant="body2" color="text.secondary">({product.reviewCount} reviews)</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Typography variant="h4" color="primary.main" fontWeight={700}>{formatPrice(product.price)}</Typography>
            {product.comparePrice > product.price && (
              <>
                <Typography variant="h6" color="text.secondary" sx={{ textDecoration: 'line-through' }}>{formatPrice(product.comparePrice)}</Typography>
                <Chip label={`${discount}% OFF`} color="error" size="small" />
              </>
            )}
          </Box>
          <Typography color="text.secondary" sx={{ mb: 3 }}>{product.description}</Typography>
          <Typography variant="body2" color={product.stock > 0 ? 'success.main' : 'error.main'} sx={{ mb: 2 }}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <TextField type="number" label="Qty" size="small" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} sx={{ width: 80 }} inputProps={{ min: 1, max: product.stock }} />
            <Button variant="contained" size="large" startIcon={<AddShoppingCartIcon />} onClick={handleAddToCart} disabled={product.stock === 0} sx={{ flex: 1 }}>
              Add to Cart
            </Button>
            <IconButton onClick={handleWishlist} color={inWishlist ? 'error' : 'default'}>
              {inWishlist ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {product.tags?.map((tag) => <Chip key={tag} label={tag} variant="outlined" size="small" />)}
          </Box>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      <Typography variant="h5" fontWeight={700} gutterBottom>Customer Reviews</Typography>
      {reviewsData?.data?.length === 0 ? (
        <Typography color="text.secondary">No reviews yet.</Typography>
      ) : (
        reviewsData?.data?.map((review) => (
          <Box key={review._id} sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography fontWeight={600}>{review.userName}</Typography>
              <Rating value={review.rating} readOnly size="small" />
            </Box>
            <Typography variant="subtitle2">{review.title}</Typography>
            <Typography variant="body2" color="text.secondary">{review.comment}</Typography>
          </Box>
        ))
      )}

      {relatedProducts.length > 0 && (
        <>
          <Divider sx={{ my: 4 }} />
          <Typography variant="h5" fontWeight={700} gutterBottom>Related Products</Typography>
          <Grid container spacing={3}>
            {relatedProducts.slice(0, 4).map((p) => (
              <Grid item xs={12} sm={6} md={3} key={p._id}><ProductCard product={p} /></Grid>
            ))}
          </Grid>
        </>
      )}
    </Box>
  );
};

export default ProductDetails;
