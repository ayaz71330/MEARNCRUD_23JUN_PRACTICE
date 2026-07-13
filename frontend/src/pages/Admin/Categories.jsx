import { useState } from 'react';
import { Box, Typography, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useGetCategoriesQuery, useCreateCategoryMutation, useUpdateCategoryMutation, useDeleteCategoryMutation } from '../../api/apiSlice';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '../../features/admin/uiSlice';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';

const AdminCategories = () => {
  const dispatch = useDispatch();
  const { data, isLoading } = useGetCategoriesQuery();
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', image: '' });

  const handleSave = async () => {
    const payload = { ...form, slug: form.slug || form.name.toLowerCase().replace(/\s+/g, '-') };
    try {
      if (editItem) await updateCategory({ id: editItem._id, ...payload }).unwrap();
      else await createCategory(payload).unwrap();
      dispatch(showSnackbar({ message: `Category ${editItem ? 'updated' : 'created'}!`, severity: 'success' }));
      setOpen(false);
    } catch {
      dispatch(showSnackbar({ message: 'Operation failed', severity: 'error' }));
    }
  };

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>Categories</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditItem(null); setForm({ name: '', slug: '', image: '' }); setOpen(true); }}>Add Category</Button>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Slug</TableCell><TableCell>Products</TableCell><TableCell>Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {data?.data?.map((cat) => (
              <TableRow key={cat._id}>
                <TableCell>{cat.name}</TableCell><TableCell>{cat.slug}</TableCell><TableCell>{cat.productCount}</TableCell>
                <TableCell>
                  <IconButton size="small" onClick={() => { setEditItem(cat); setForm(cat); setOpen(true); }}><EditIcon /></IconButton>
                  <IconButton size="small" color="error" onClick={async () => { await deleteCategory(cat._id); dispatch(showSnackbar({ message: 'Deleted', severity: 'success' })); }}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editItem ? 'Edit Category' : 'Add Category'}</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} sx={{ mt: 1, mb: 2 }} />
          <TextField fullWidth label="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth label="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        </DialogContent>
        <DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSave}>Save</Button></DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminCategories;
