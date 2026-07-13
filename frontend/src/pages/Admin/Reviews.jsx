import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Rating, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useGetAllReviewsQuery, useDeleteReviewMutation } from '../../api/apiSlice';
import { useDispatch } from 'react-redux';
import { showSnackbar } from '../../features/admin/uiSlice';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import { formatDate } from '../../utils';

const AdminReviews = () => {
  const dispatch = useDispatch();
  const { data, isLoading } = useGetAllReviewsQuery();
  const [deleteReview] = useDeleteReviewMutation();

  const handleDelete = async (id) => {
    if (window.confirm('Delete this review?')) {
      await deleteReview(id);
      dispatch(showSnackbar({ message: 'Review deleted', severity: 'success' }));
    }
  };

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>Review Management</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow><TableCell>User</TableCell><TableCell>Product ID</TableCell><TableCell>Rating</TableCell><TableCell>Title</TableCell><TableCell>Comment</TableCell><TableCell>Date</TableCell><TableCell>Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {data?.data?.map((r) => (
              <TableRow key={r._id}>
                <TableCell>{r.userName}</TableCell>
                <TableCell>{r.productId}</TableCell>
                <TableCell><Rating value={r.rating} readOnly size="small" /></TableCell>
                <TableCell>{r.title}</TableCell>
                <TableCell sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.comment}</TableCell>
                <TableCell>{formatDate(r.createdAt)}</TableCell>
                <TableCell><IconButton size="small" color="error" onClick={() => handleDelete(r._id)}><DeleteIcon /></IconButton></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AdminReviews;
