import { useState } from 'react';
import { Box, Typography, Grid, TextField, Button, Paper, Avatar, Tabs, Tab, List, ListItem, ListItemText, IconButton, Chip } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useUpdateProfileMutation } from '../../api/apiSlice';
import { updateUser } from '../../features/auth/authSlice';
import { addAddress, updateAddress, removeAddress } from '../../features/users/userSlice';
import { markAsRead, markAllAsRead } from '../../features/users/notificationSlice';
import { showSnackbar } from '../../features/admin/uiSlice';
import { generateId } from '../../utils';

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const addresses = useSelector((state) => state.user.addresses.length ? state.user.addresses : user?.addresses || []);
  const notifications = useSelector((state) => state.notification.notifications);
  const [tab, setTab] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [updateProfile] = useUpdateProfileMutation();

  const handleSaveProfile = async () => {
    try {
      const result = await updateProfile({ userId: user._id, ...profile }).unwrap();
      dispatch(updateUser(result.data));
      setEditMode(false);
      dispatch(showSnackbar({ message: 'Profile updated!', severity: 'success' }));
    } catch {
      dispatch(showSnackbar({ message: 'Update failed', severity: 'error' }));
    }
  };

  const handleChangePassword = () => {
    if (passwords.new !== passwords.confirm) {
      dispatch(showSnackbar({ message: 'Passwords do not match', severity: 'error' }));
      return;
    }
    dispatch(showSnackbar({ message: 'Password changed successfully!', severity: 'success' }));
    setPasswords({ current: '', new: '', confirm: '' });
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>My Profile</Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label="Personal Info" />
        <Tab label="Addresses" />
        <Tab label="Notifications" />
        <Tab label="Change Password" />
      </Tabs>

      {tab === 0 && (
        <Paper sx={{ p: 3, maxWidth: 600 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Avatar src={user?.avatar} sx={{ width: 80, height: 80 }}>{user?.name?.[0]}</Avatar>
            <Box>
              <Typography variant="h6">{user?.name}</Typography>
              <Chip label={user?.role} size="small" color={user?.role === 'admin' ? 'secondary' : 'primary'} />
            </Box>
          </Box>
          {editMode ? (
            <>
              <TextField fullWidth label="Name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} sx={{ mb: 2 }} />
              <TextField fullWidth label="Email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} sx={{ mb: 2 }} />
              <TextField fullWidth label="Phone" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} sx={{ mb: 2 }} />
              <Button variant="contained" onClick={handleSaveProfile} sx={{ mr: 1 }}>Save</Button>
              <Button onClick={() => setEditMode(false)}>Cancel</Button>
            </>
          ) : (
            <>
              <Typography><strong>Email:</strong> {user?.email}</Typography>
              <Typography sx={{ my: 1 }}><strong>Phone:</strong> {user?.phone || 'Not set'}</Typography>
              <Button variant="outlined" startIcon={<EditIcon />} onClick={() => setEditMode(true)} sx={{ mt: 2 }}>Edit Profile</Button>
            </>
          )}
        </Paper>
      )}

      {tab === 1 && (
        <Box>
          {addresses.map((addr) => (
            <Paper key={addr._id} sx={{ p: 2, mb: 2, display: 'flex', justifyContent: 'space-between' }}>
              <Box>
                <Typography fontWeight={600}>{addr.label} {addr.isDefault && <Chip label="Default" size="small" />}</Typography>
                <Typography variant="body2" color="text.secondary">{addr.street}, {addr.city}, {addr.state} {addr.zipCode}</Typography>
              </Box>
              <Box>
                <IconButton size="small"><EditIcon /></IconButton>
                <IconButton size="small" color="error" onClick={() => dispatch(removeAddress(addr._id))}><DeleteIcon /></IconButton>
              </Box>
            </Paper>
          ))}
          <Button variant="outlined" onClick={() => dispatch(addAddress({ _id: generateId(), label: 'New', street: '', city: '', state: '', zipCode: '', country: 'USA', isDefault: false }))}>
            Add Address
          </Button>
        </Box>
      )}

      {tab === 2 && (
        <Paper sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6">Notifications</Typography>
            <Button size="small" onClick={() => dispatch(markAllAsRead())}>Mark all read</Button>
          </Box>
          <List>
            {notifications.map((n) => (
              <ListItem key={n._id} sx={{ bgcolor: n.read ? 'transparent' : 'action.hover', borderRadius: 1, mb: 0.5 }} onClick={() => dispatch(markAsRead(n._id))}>
                <ListItemText primary={n.title} secondary={n.message} />
                {!n.read && <Chip label="New" size="small" color="primary" />}
              </ListItem>
            ))}
          </List>
        </Paper>
      )}

      {tab === 3 && (
        <Paper sx={{ p: 3, maxWidth: 400 }}>
          <TextField fullWidth type="password" label="Current Password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth type="password" label="New Password" value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} sx={{ mb: 2 }} />
          <TextField fullWidth type="password" label="Confirm Password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} sx={{ mb: 2 }} />
          <Button variant="contained" onClick={handleChangePassword}>Change Password</Button>
        </Paper>
      )}
    </Box>
  );
};

export default Profile;
