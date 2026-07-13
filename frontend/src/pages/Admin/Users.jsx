import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, IconButton, Avatar } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useGetUsersQuery, useDeleteUserMutation } from '../../api/apiSlice';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '../../features/admin/uiSlice';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { formatDate } from '../../utils';

const AdminUsers = () => {
  const dispatch = useDispatch();
  const { data, isLoading } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();

  const handleDelete = async (id) => {
    if (window.confirm('Delete this user?')) {
      await deleteUser(id);
      dispatch(showSnackbar({ message: 'User deleted', severity: 'success' }));
    }
  };

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>User Management</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow><TableCell>User</TableCell><TableCell>Email</TableCell><TableCell>Role</TableCell><TableCell>Phone</TableCell><TableCell>Joined</TableCell><TableCell>Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {data?.data?.map((user) => (
              <TableRow key={user._id}>
                <TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Avatar src={user.avatar} sx={{ width: 32, height: 32 }}>{user.name[0]}</Avatar>{user.name}</Box></TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell><Chip label={user.role} size="small" color={user.role === 'admin' ? 'secondary' : 'default'} /></TableCell>
                <TableCell>{user.phone || '-'}</TableCell>
                <TableCell>{user.createdAt ? formatDate(user.createdAt) : '-'}</TableCell>
                <TableCell><IconButton size="small" color="error" onClick={() => handleDelete(user._id)} disabled={user.role === 'admin'}><DeleteIcon /></IconButton></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AdminUsers;
