import { Box, Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import GlobalSnackbar from '../components/common/GlobalSnackbar';

const MainLayout = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Header />
    <Box component="main" sx={{ flexGrow: 1 }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
    <Footer />
    <GlobalSnackbar />
  </Box>
);

export default MainLayout;
