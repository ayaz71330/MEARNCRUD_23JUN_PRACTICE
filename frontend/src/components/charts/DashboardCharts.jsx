import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Paper, Typography } from '@mui/material';

export const RevenueChart = ({ data }) => (
  <Paper sx={{ p: 3 }}>
    <Typography variant="h6" gutterBottom>Revenue Overview</Typography>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip formatter={(v) => [`$${v}`, 'Revenue']} />
        <Legend />
        <Line type="monotone" dataKey="revenue" stroke="#1976d2" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  </Paper>
);

export const SalesChart = ({ data }) => (
  <Paper sx={{ p: 3 }}>
    <Typography variant="h6" gutterBottom>Sales Overview</Typography>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="sales" fill="#9c27b0" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </Paper>
);

export const OrdersChart = ({ data }) => (
  <Paper sx={{ p: 3 }}>
    <Typography variant="h6" gutterBottom>Orders Overview</Typography>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="orders" stroke="#2e7d32" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  </Paper>
);
