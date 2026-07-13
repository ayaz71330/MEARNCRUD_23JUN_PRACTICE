import { Box, Typography, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';

const ErrorState = ({ message = 'Something went wrong', onRetry }) => (
  <Box sx={{ textAlign: 'center', py: 6 }}>
    <ErrorOutlineIcon sx={{ fontSize: 64, color: 'error.main', mb: 2 }} />
    <Typography variant="h6" gutterBottom>
      Oops!
    </Typography>
    <Typography color="text.secondary" sx={{ mb: 3 }}>
      {message}
    </Typography>
    {onRetry && (
      <Button variant="contained" onClick={onRetry}>
        Try Again
      </Button>
    )}
  </Box>
);

export default ErrorState;
