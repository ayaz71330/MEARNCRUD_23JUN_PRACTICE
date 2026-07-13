import { Grid, Typography } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import { useGetDashboardStatsQuery } from '../../api/apiSlice';
import StatCard from '../../components/cards/StatCard';
import { RevenueChart, SalesChart, OrdersChart } from '../../components/charts/DashboardCharts';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { formatPrice } from '../../utils';

const Dashboard = () => {
  const { data, isLoading } = useGetDashboardStatsQuery();
  const stats = data?.data;

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <>
      <Typography variant="h4" fontWeight={700} gutterBottom>Dashboard</Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Revenue" value={formatPrice(stats?.revenue)} icon={<AttachMoneyIcon />} color="primary.main" subtitle="Total revenue" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Orders" value={stats?.orders} icon={<ShoppingBagIcon />} color="success.main" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Users" value={stats?.users} icon={<PeopleIcon />} color="info.main" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Products" value={stats?.products} icon={<InventoryIcon />} color="warning.main" />
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}><RevenueChart data={stats?.revenueChart} /></Grid>
        <Grid item xs={12} md={4}><SalesChart data={stats?.salesChart} /></Grid>
        <Grid item xs={12} md={4}><OrdersChart data={stats?.ordersChart} /></Grid>
      </Grid>
    </>
  );
};

export default Dashboard;
