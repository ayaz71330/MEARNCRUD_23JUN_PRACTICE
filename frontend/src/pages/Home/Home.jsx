import { Box, Typography, Button, Grid, Container } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGetFeaturedProductsQuery, useGetNewArrivalsQuery, useGetBestSellersQuery, useGetCategoriesQuery } from '../../api/apiSlice';
import ProductCard from '../../components/cards/ProductCard';
import CategoryCard from '../../components/cards/CategoryCard';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { APP_TAGLINE } from '../../constants';

const SectionTitle = ({ title, subtitle, linkTo }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
    <Box>
      <Typography variant="h5" fontWeight={700}>{title}</Typography>
      {subtitle && <Typography color="text.secondary">{subtitle}</Typography>}
    </Box>
    {linkTo && <Button component={Link} to={linkTo}>View All</Button>}
  </Box>
);

const ProductGrid = ({ products, loading }) => {
  if (loading) return <LoadingSpinner />;
  return (
    <Grid container spacing={3}>
      {products?.map((product) => (
        <Grid item xs={12} sm={6} md={3} key={product._id}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <ProductCard product={product} />
          </motion.div>
        </Grid>
      ))}
    </Grid>
  );
};

const Home = () => {
  const { data: featured, isLoading: loadingFeatured } = useGetFeaturedProductsQuery();
  const { data: newArrivals, isLoading: loadingNew } = useGetNewArrivalsQuery();
  const { data: bestSellers, isLoading: loadingBest } = useGetBestSellersQuery();
  const { data: categories, isLoading: loadingCategories } = useGetCategoriesQuery();

  return (
    <Box sx={{ mx: -3 }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          px: 3,
          textAlign: 'center',
          borderRadius: 2,
          mb: 6,
        }}
      >
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <Typography variant="h2" fontWeight={800} gutterBottom sx={{ fontSize: { xs: '2rem', md: '3.5rem' } }}>
            Welcome to ShopVerse
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>{APP_TAGLINE}</Typography>
          <Button component={Link} to="/products" variant="contained" size="large" sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}>
            Shop Now
          </Button>
        </motion.div>
      </Box>

      <Container maxWidth="lg">
        <SectionTitle title="Shop by Category" subtitle="Browse our collections" linkTo="/products" />
        {loadingCategories ? <LoadingSpinner /> : (
          <Grid container spacing={3} sx={{ mb: 6 }}>
            {categories?.data?.map((cat) => (
              <Grid item xs={6} sm={4} md={2} key={cat._id}>
                <CategoryCard category={cat} />
              </Grid>
            ))}
          </Grid>
        )}

        <SectionTitle title="Featured Products" subtitle="Handpicked for you" linkTo="/products" />
        <ProductGrid products={featured?.data} loading={loadingFeatured} />

        <Box sx={{ mt: 6 }}>
          <SectionTitle title="New Arrivals" subtitle="Fresh additions to our store" linkTo="/products?sort=newest" />
          <ProductGrid products={newArrivals?.data} loading={loadingNew} />
        </Box>

        <Box sx={{ mt: 6, mb: 4 }}>
          <SectionTitle title="Best Sellers" subtitle="Most loved by customers" linkTo="/products?sort=popular" />
          <ProductGrid products={bestSellers?.data} loading={loadingBest} />
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
