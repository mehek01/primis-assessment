'use client';

import { Dialog, DialogTitle, DialogContent, TextField, Button } from '@mui/material';
import { useState, useEffect } from 'react';
import { User } from '../features/users/users.types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (user: User) => void;
  editingUser?: User | null;
}

export default function UserModal({ open, onClose, onSave, editingUser }: Props) {
  const [form, setForm] = useState<User>({
    id: 0,
    first_name: '',
    last_name: '',
    email: '',
  });

useEffect(() => {
  if (!open) return;

  if (editingUser) {
    setForm({ ...editingUser }); 
  } else {
    setForm({
      id: 0,
      first_name: '',
      last_name: '',
      email: '',
    });
  }
}, [editingUser, open]);

const handleChange = (field: keyof User, value: string) => {
  setForm((prev) => ({
    ...prev,
    [field]: value,
  }));
};

  const handleSubmit = () => {
    if (!form.first_name || !form.last_name || !form.email) return;
    onSave(form);
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editingUser ? 'Edit User' : 'Add User'}</DialogTitle>

      <DialogContent>
        <TextField
          label="First Name"
          fullWidth
          margin="dense"
          value={form.first_name}
          onChange={(e) => handleChange('first_name', e.target.value)}
        />
        <TextField
          label="Last Name"
          fullWidth
          margin="dense"
          value={form.last_name}
          onChange={(e) => handleChange('last_name', e.target.value)}
        />
        <TextField
          label="Email"
          fullWidth
          margin="dense"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />

        <Button onClick={handleSubmit} variant="contained" sx={{ mt: 2 }}>
          Save
        </Button>
      </DialogContent>
    </Dialog>
  );
}