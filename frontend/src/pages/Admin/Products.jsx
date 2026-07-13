import { useState } from 'react';
import { Box, Typography, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControlLabel, Switch } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useGetProductsQuery, useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation, useGetCategoriesQuery } from '../../api/apiSlice';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '../../features/admin/uiSlice';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { formatPrice } from '../../utils';

const emptyProduct = { name: '', description: '', price: '', comparePrice: '', category: '', stock: '', featured: false, newArrival: false, bestSeller: false, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'], tags: [] };

const AdminProducts = () => {
  const dispatch = useDispatch();
  const { data, isLoading } = useGetProductsQuery({ limit: 100 });
  const { data: categories } = useGetCategoriesQuery();
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyProduct);

  const handleOpen = (item = null) => {
    setEditItem(item);
    setForm(item ? { ...item } : emptyProduct);
    setOpen(true);
  };

  const handleSave = async () => {
    const payload = { ...form, price: parseFloat(form.price), comparePrice: parseFloat(form.comparePrice) || 0, stock: parseInt(form.stock) || 0, slug: form.name.toLowerCase().replace(/\s+/g, '-'), categoryName: categories?.data?.find((c) => c._id === form.category)?.name || '' };
    try {
      if (editItem) {
        await updateProduct({ id: editItem._id, ...payload }).unwrap();
      } else {
        await createProduct(payload).unwrap();
      }
      dispatch(showSnackbar({ message: `Product ${editItem ? 'updated' : 'created'}!`, severity: 'success' }));
      setOpen(false);
    } catch {
      dispatch(showSnackbar({ message: 'Operation failed', severity: 'error' }));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this product?')) {
      await deleteProduct(id);
      dispatch(showSnackbar({ message: 'Product deleted', severity: 'success' }));
    }
  };

  const columns = [
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'categoryName', headerName: 'Category', width: 130 },
    { field: 'price', headerName: 'Price', width: 100, valueFormatter: (v) => formatPrice(v) },
    { field: 'stock', headerName: 'Stock', width: 80 },
    { field: 'rating', headerName: 'Rating', width: 80 },
    {
      field: 'actions', headerName: 'Actions', width: 120, sortable: false,
      renderCell: (params) => (
        <>
          <IconButton size="small" onClick={() => handleOpen(params.row)}><EditIcon /></IconButton>
          <IconButton size="small" color="error" onClick={() => handleDelete(params.row._id)}><DeleteIcon /></IconButton>
        </>
      ),
    },
  ];

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>Products</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>Add Product</Button>
      </Box>
      <DataGrid rows={data?.data || []} columns={columns} getRowId={(r) => r._id} autoHeight pageSizeOptions={[10, 25]} initialState={{ pagination: { paginationModel: { pageSize: 10 } } }} />

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editItem ? 'Edit Product' : 'Add Product'}</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} sx={{ mt: 1, mb: 2 }} />
          <TextField fullWidth label="Description" multiline rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth label="Compare Price" type="number" value={form.comparePrice} onChange={(e) => setForm({ ...form, comparePrice: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth select label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} SelectProps={{ native: true }} sx={{ mb: 2 }}>
            <option value="">Select Category</option>
            {categories?.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </TextField>
          <TextField fullWidth label="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} sx={{ mb: 2 }} />
          <FormControlLabel control={<Switch checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />} label="Featured" />
          <FormControlLabel control={<Switch checked={form.newArrival} onChange={(e) => setForm({ ...form, newArrival: e.target.checked })} />} label="New Arrival" />
          <FormControlLabel control={<Switch checked={form.bestSeller} onChange={(e) => setForm({ ...form, bestSeller: e.target.checked })} />} label="Best Seller" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminProducts;
