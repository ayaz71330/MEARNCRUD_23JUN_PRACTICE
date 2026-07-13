import { Box, Typography, Paper, Chip, Grid, Divider } from '@mui/material';
import { useSelector } from 'react-redux';
import { useGetOrdersQuery } from '../../api/apiSlice';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import { formatPrice, formatDate } from '../../utils';
import { ORDER_STATUS } from '../../constants';

const Orders = () => {
  const { user } = useSelector((state) => state.auth);
  const { data, isLoading } = useGetOrdersQuery(user?._id);

  if (isLoading) return <LoadingSpinner fullScreen />;

  const orders = data?.data || [];

  if (orders.length === 0) {
    return <EmptyState title="No orders yet" description="Your order history will appear here." />;
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>My Orders</Typography>
      {orders.map((order) => (
        <Paper key={order._id} sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography fontWeight={700}>{order.orderNumber}</Typography>
              <Typography variant="body2" color="text.secondary">{formatDate(order.createdAt)}</Typography>
            </Box>
            <Chip label={ORDER_STATUS[order.status]?.label || order.status} color={ORDER_STATUS[order.status]?.color || 'default'} />
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            {order.items.map((item, i) => (
              <Grid item xs={12} sm={6} key={i}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Box component="img" src={item.image} alt={item.name} sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 1 }} />
                  <Box>
                    <Typography variant="body2" fontWeight={600}>{item.name}</Typography>
                    <Typography variant="caption" color="text.secondary">Qty: {item.quantity} × {formatPrice(item.price)}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Typography variant="h6" fontWeight={700} color="primary.main">Total: {formatPrice(order.total)}</Typography>
          </Box>
        </Paper>
      ))}
    </Box>
  );
};

export default Orders;
