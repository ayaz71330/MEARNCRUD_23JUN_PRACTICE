import { useState } from 'react';
import { Box, Typography, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, FormControlLabel, Switch } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useGetCouponsQuery, useCreateCouponMutation, useUpdateCouponMutation, useDeleteCouponMutation } from '../../api/apiSlice';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '../../features/admin/uiSlice';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { formatDate } from '../../utils';

const AdminCoupons = () => {
  const dispatch = useDispatch();
  const { data, isLoading } = useGetCouponsQuery();
  const [createCoupon] = useCreateCouponMutation();
  const [updateCoupon] = useUpdateCouponMutation();
  const [deleteCoupon] = useDeleteCouponMutation();
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ code: '', discountType: 'percentage', discountValue: '', minOrderAmount: '', maxDiscount: '', usageLimit: '', expiresAt: '', isActive: true });

  const handleSave = async () => {
    const payload = { ...form, discountValue: parseFloat(form.discountValue), minOrderAmount: parseFloat(form.minOrderAmount), maxDiscount: parseFloat(form.maxDiscount), usageLimit: parseInt(form.usageLimit) };
    try {
      if (editItem) await updateCoupon({ id: editItem._id, ...payload }).unwrap();
      else await createCoupon(payload).unwrap();
      dispatch(showSnackbar({ message: `Coupon ${editItem ? 'updated' : 'created'}!`, severity: 'success' }));
      setOpen(false);
    } catch {
      dispatch(showSnackbar({ message: 'Operation failed', severity: 'error' }));
    }
  };

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>Coupon Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditItem(null); setForm({ code: '', discountType: 'percentage', discountValue: '', minOrderAmount: '', maxDiscount: '', usageLimit: '', expiresAt: '', isActive: true }); setOpen(true); }}>Add Coupon</Button>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow><TableCell>Code</TableCell><TableCell>Type</TableCell><TableCell>Value</TableCell><TableCell>Min Order</TableCell><TableCell>Used</TableCell><TableCell>Expires</TableCell><TableCell>Status</TableCell><TableCell>Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {data?.data?.map((c) => (
              <TableRow key={c._id}>
                <TableCell><strong>{c.code}</strong></TableCell>
                <TableCell>{c.discountType}</TableCell>
                <TableCell>{c.discountType === 'percentage' ? `${c.discountValue}%` : `$${c.discountValue}`}</TableCell>
                <TableCell>${c.minOrderAmount}</TableCell>
                <TableCell>{c.usedCount}/{c.usageLimit}</TableCell>
                <TableCell>{formatDate(c.expiresAt)}</TableCell>
                <TableCell><Chip label={c.isActive ? 'Active' : 'Inactive'} size="small" color={c.isActive ? 'success' : 'default'} /></TableCell>
                <TableCell>
                  <IconButton size="small" onClick={() => { setEditItem(c); setForm(c); setOpen(true); }}><EditIcon /></IconButton>
                  <IconButton size="small" color="error" onClick={async () => { await deleteCoupon(c._id); dispatch(showSnackbar({ message: 'Deleted', severity: 'success' })); }}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editItem ? 'Edit Coupon' : 'Add Coupon'}</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} sx={{ mt: 1, mb: 2 }} />
          <TextField fullWidth select label="Discount Type" value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })} SelectProps={{ native: true }} sx={{ mb: 2 }}>
            <option value="percentage">Percentage</option><option value="fixed">Fixed Amount</option>
          </TextField>
          <TextField fullWidth label="Discount Value" type="number" value={form.discountValue} onChange={(e) => setForm({ ...form, discountValue: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth label="Min Order Amount" type="number" value={form.minOrderAmount} onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth label="Max Discount" type="number" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth label="Usage Limit" type="number" value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth label="Expires At" type="date" value={form.expiresAt?.split('T')[0] || ''} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} InputLabelProps={{ shrink: true }} sx={{ mb: 2 }} />
          <FormControlLabel control={<Switch checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />} label="Active" />
        </DialogContent>
        <DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSave}>Save</Button></DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminCoupons;
