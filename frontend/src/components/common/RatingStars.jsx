import { Box, Typography, Chip } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

const RatingStars = ({ rating, reviewCount, size = 'small' }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
    <StarIcon sx={{ fontSize: size === 'small' ? 16 : 20, color: 'warning.main' }} />
    <Typography variant={size === 'small' ? 'body2' : 'body1'} fontWeight={600}>
      {rating?.toFixed(1)}
    </Typography>
    {reviewCount !== undefined && (
      <Typography variant="caption" color="text.secondary">
        ({reviewCount})
      </Typography>
    )}
  </Box>
);

export const DiscountBadge = ({ price, comparePrice }) => {
  if (!comparePrice || comparePrice <= price) return null;
  const discount = Math.round(((comparePrice - price) / comparePrice) * 100);
  return <Chip label={`-${discount}%`} size="small" color="error" sx={{ fontWeight: 700 }} />;
};

export default RatingStars;
