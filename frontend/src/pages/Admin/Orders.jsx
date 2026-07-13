import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, Select, MenuItem } from '@mui/material';
import { useGetOrdersQuery, useUpdateOrderStatusMutation } from '../../api/apiSlice';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '../../features/admin/uiSlice';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { formatPrice, formatDate } from '../../utils';
import { ORDER_STATUS } from '../../constants';

const AdminOrders = () => {
  const dispatch = useDispatch();
  const { data, isLoading } = useGetOrdersQuery();
  const [updateStatus] = useUpdateOrderStatusMutation();

  const handleStatusChange = async (id, status) => {
    await updateStatus({ id, status });
    dispatch(showSnackbar({ message: 'Order status updated', severity: 'success' }));
  };

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>Order Management</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow><TableCell>Order #</TableCell><TableCell>Date</TableCell><TableCell>Items</TableCell><TableCell>Total</TableCell><TableCell>Status</TableCell><TableCell>Payment</TableCell></TableRow></TableHead>
          <TableBody>
            {data?.data?.map((order) => (
              <TableRow key={order._id}>
                <TableCell>{order.orderNumber}</TableCell>
                <TableCell>{formatDate(order.createdAt)}</TableCell>
                <TableCell>{order.items.length} item(s)</TableCell>
                <TableCell>{formatPrice(order.total)}</TableCell>
                <TableCell>
                  <Select size="small" value={order.status} onChange={(e) => handleStatusChange(order._id, e.target.value)}>
                    {Object.keys(ORDER_STATUS).map((s) => <MenuItem key={s} value={s}>{ORDER_STATUS[s].label}</MenuItem>)}
                  </Select>
                </TableCell>
                <TableCell><Chip label={order.paymentMethod} size="small" variant="outlined" /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AdminOrders;
