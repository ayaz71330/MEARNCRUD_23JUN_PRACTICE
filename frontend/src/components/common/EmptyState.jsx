import { Box, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

const EmptyState = ({ title = 'No items found', description = 'Try adjusting your filters or check back later.' }) => (
  <Box sx={{ textAlign: 'center', py: 8 }}>
    <InboxIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
    <Typography variant="h6" gutterBottom>
      {title}
    </Typography>
    <Typography color="text.secondary">{description}</Typography>
  </Box>
);

export default EmptyState;
