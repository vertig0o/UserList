import { useState, useEffect } from "react";
import type { User } from "../types";
import UserForm from "../components/UserForm";
import api from "../services/api";
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
} from "@mui/material";

import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<User | null>(null);

  useEffect(() => {
    api.get<User[]>("/users").then(res => setUsers(res.data));
  }, []);

  const handleSave = async (user: User) => {
    if (!user.name?.trim() || !user.username?.trim() || !user.email?.trim()) {
      alert("Lütfen tüm alanları doldurun!");
      return;
    }
    if (user.id) {
      await api.put(`/users/${user.id}`, user);
      setUsers(users.map(u => (u.id === user.id ? user : u)));
    } else {
      const res = await api.post("/users", user);
      setUsers([...users, { ...user, id: res.data.id || users.length + 1 }]);
    }
  };

  const onToggleEditMode = (user: User) => {
    setEditingId(user.id!);
    setEditForm(user);
  };

  // Inline input değişiklikleri
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editForm) return;
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Düzenlemeyi kaydet
  const onSaveEdit = async () => {
    if (!editForm || !editForm.id) return;
    await api.put(`/users/${editForm.id}`, editForm);
    setUsers(users.map(u => (u.id === editForm.id ? editForm : u)));
    setEditingId(null);
    setEditForm(null);
  };

  // Düzenlemeyi iptal et
  const onRevert = () => {
    setEditingId(null);
    setEditForm(null);
  };

  // Kullanıcı sil
  const handleDelete = async (id?: number) => {
    if (!id) return;
    await api.delete(`/users/${id}`);
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div style={{ padding: "16px" }}>
      <Typography
        sx={{ marginTop: 2, maxWidth: 800, marginX: "auto", p: 1 }}
        variant="h5"
        gutterBottom
      >
        Kullanıcılar
      </Typography>

      {/* Yeni Kullanıcı Ekleme Formu */}
      <UserForm selectedUser={null} onSave={handleSave} onCancel={() => {}} />

      {/* Kullanıcı Tablosu */}
      <TableContainer
        component={Paper}
        sx={{ marginTop: 2, maxWidth: 800, marginX: "auto", p: 1 }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">ID</TableCell>
              <TableCell align="center">Ad</TableCell>
              <TableCell align="center">Kullanıcı Adı</TableCell>
              <TableCell align="center">Email</TableCell>
              <TableCell align="center">İşlem</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id}>
                <TableCell align="center">{user.id}</TableCell>

                {editingId === user.id ? (
                  <>
                    <TableCell align="center">
                      <TextField
                        name="name"
                        value={editForm?.name || ""}
                        onChange={handleEditChange}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <TextField
                        name="username"
                        value={editForm?.username || ""}
                        onChange={handleEditChange}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <TextField
                        name="email"
                        value={editForm?.email || ""}
                        onChange={handleEditChange}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <IconButton aria-label="done" onClick={onSaveEdit}>
                        <DoneIcon />
                      </IconButton>
                      <IconButton aria-label="revert" onClick={onRevert}>
                        <CloseIcon />
                      </IconButton>
                    </TableCell>
                  </>
                ) : (
                  <>
                    <TableCell align="center">{user.name}</TableCell>
                    <TableCell align="center">{user.username}</TableCell>
                    <TableCell align="center">{user.email}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        aria-label="edit"
                        onClick={() => onToggleEditMode(user)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        aria-label="delete"
                        onClick={() => handleDelete(user.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Users;
