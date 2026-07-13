import { Snackbar, Alert } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { hideSnackbar } from '../../features/admin/uiSlice';

const GlobalSnackbar = () => {
  const dispatch = useDispatch();
  const { open, message, severity } = useSelector((state) => state.ui.snackbar);

  return (
    <Snackbar open={open} autoHideDuration={3000} onClose={() => dispatch(hideSnackbar())} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
      <Alert severity={severity} onClose={() => dispatch(hideSnackbar())} variant="filled">{message}</Alert>
    </Snackbar>
  );
};

export default GlobalSnackbar;
