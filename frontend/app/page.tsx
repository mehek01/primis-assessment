'use client';
import { useState } from 'react';
import { Box, Button, Container, Paper, Typography } from '@mui/material';
import UserTable from '../components/UserTable';
import UserModal from '../components/UserModal';
import { initialUsers } from '../features/users/users.data';
import { User } from '../features/users/users.types';

export default function Home() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleAdd = () => {
    setEditingUser(null);
    setOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setOpen(true);
  };

const handleSave = (user: User) => {
  if (editingUser) {
    setUsers(users.map((u) => (u.id === user.id ? { ...user } : u)));
  } else {
    const newId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;

    setUsers([...users, { ...user, id: newId }]);
  }
setEditingUser(null);
  setOpen(false);
};

 return (
  <Container maxWidth="md" sx={{ mt: 5 }}>
      
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight="bold">
          User Management
        </Typography>

        <Button variant="contained" onClick={handleAdd}>
          Add User
        </Button>
      </Box>

      <UserTable users={users} onEdit={handleEdit} />

      <UserModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSave}
        editingUser={editingUser}
      />

  </Container>
);
}