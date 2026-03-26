'use client';
import { Table, TableHead, TableRow, TableCell, TableBody, Button, Chip, TableContainer, Paper } from '@mui/material';
import { User } from '../features/users/users.types';

interface Props {
    users: User[];
    onEdit: (user: User) => void;
}

export default function UserTable({ users, onEdit }: Props) {
    return (
        <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
            <Table>
                <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableCell><b>ID</b></TableCell>
                        <TableCell><b>First Name</b></TableCell>
                        <TableCell><b>Last Name</b></TableCell>
                        <TableCell><b>Email</b></TableCell>
                        <TableCell><b>Action</b></TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {users.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} align="center">
                                No users found
                            </TableCell>
                        </TableRow>
                    ) : (
                        users.map((user) => (
                            <TableRow key={user.id} hover>
                                <TableCell>{user.id}</TableCell>
                                <TableCell>{user.first_name}</TableCell>
                                <TableCell>{user.last_name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Button variant="outlined" size="small" onClick={() => onEdit(user)}>
                                        Edit
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}