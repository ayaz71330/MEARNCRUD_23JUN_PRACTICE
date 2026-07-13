import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Box, Grid, Typography, TextField, Select, MenuItem, FormControl, InputLabel, Slider, Pagination, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useGetProductsQuery, useGetCategoriesQuery } from '../../api/apiSlice';
import ProductCard from '../../components/cards/ProductCard';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { SORT_OPTIONS, ITEMS_PER_PAGE } from '../../constants';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useGetProductsQuery({
    search, category, sort, minPrice: priceRange[0], maxPrice: priceRange[1], page, limit: ITEMS_PER_PAGE,
  });
  const { data: categories } = useGetCategoriesQuery();

  useEffect(() => {
    setPage(1);
  }, [search, category, sort, priceRange]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (search) params.set('search', search); else params.delete('search');
    setSearchParams(params);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>All Products</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 2, position: 'sticky', top: 80 }}>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>Filters</Typography>

            <Box component="form" onSubmit={handleSearchSubmit} sx={{ mb: 2 }}>
              <TextField
                fullWidth size="small" placeholder="Search..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
              />
            </Box>

            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Category</InputLabel>
              <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value)}>
                <MenuItem value="">All Categories</MenuItem>
                {categories?.data?.map((c) => <MenuItem key={c._id} value={c._id}>{c.name}</MenuItem>)}
              </Select>
            </FormControl>

            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Sort By</InputLabel>
              <Select value={sort} label="Sort By" onChange={(e) => setSort(e.target.value)}>
                {SORT_OPTIONS.map((o) => <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>)}
              </Select>
            </FormControl>

            <Typography variant="body2" gutterBottom>Price Range</Typography>
            <Slider value={priceRange} onChange={(_, v) => setPriceRange(v)} min={0} max={500} valueLabelDisplay="auto" valueLabelFormat={(v) => `$${v}`} />
          </Box>
        </Grid>

        <Grid item xs={12} md={9}>
          {isLoading || isFetching ? <LoadingSpinner /> : data?.data?.length === 0 ? (
            <EmptyState title="No products found" description="Try adjusting your search or filters." />
          ) : (
            <>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Showing {data?.data?.length} of {data?.total} products
              </Typography>
              <Grid container spacing={3}>
                {data?.data?.map((product) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
              </Grid>
              {data?.totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Pagination count={data.totalPages} page={page} onChange={(_, p) => setPage(p)} color="primary" />
                </Box>
              )}
            </>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default Products;
