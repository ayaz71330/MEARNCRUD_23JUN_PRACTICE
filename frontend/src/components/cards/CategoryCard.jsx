import { Card, CardActionArea, CardMedia, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => (
  <Card
    component={Link}
    to={`/products?category=${category._id}`}
    sx={{ textDecoration: 'none', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.03)' } }}
  >
    <CardActionArea>
      <CardMedia component="img" height="140" image={category.image} alt={category.name} />
      <CardContent sx={{ textAlign: 'center' }}>
        <Typography variant="subtitle1" fontWeight={600}>{category.name}</Typography>
        <Typography variant="caption" color="text.secondary">{category.productCount} products</Typography>
      </CardContent>
    </CardActionArea>
  </Card>
);

export default CategoryCard;
