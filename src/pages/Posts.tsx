import { useState, useEffect } from "react";
import type { Post, User } from "../types";
import api from "../services/api";
import AddIcon from "@mui/icons-material/Add";
import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Post | null>(null);

  const [newPost, setNewPost] = useState<Omit<Post, "id">>({
    title: "",
    userId: 1,
  });

  useEffect(() => {
    api.get<User[]>("/users").then(res => setUsers(res.data));
    api.get<Post[]>("/posts").then(res => setPosts(res.data));
  }, []);

  // Silme
  const handleDelete = async (id?: number) => {
    if (!id) return;
    await api.delete(`/posts/${id}`);
    setPosts(posts.filter(p => p.id !== id));
  };

  // Edit başlatma
  const onToggleEditMode = (post: Post) => {
    setEditingId(post.id!);
    setEditForm(post);
  };

  // Edit alanı değişiklik
  const handleEditChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!editForm) return;
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Kaydetme
  const onSaveEdit = async () => {
    if (!editForm || !editForm.id) return;
    await api.put(`/posts/${editForm.id}`, editForm);
    setPosts(posts.map(p => (p.id === editForm.id ? editForm : p)));
    setEditingId(null);
    setEditForm(null);
  };

  // Vazgeç
  const onRevert = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const handleAddPost = async () => {
    if (!newPost.title.trim()) return;

    const res = await api.post("/posts", newPost);
    const ids = posts
      .map(p => p.id)
      .filter((id): id is number => id !== undefined);
    const newId = ids.length ? Math.max(...ids) + 1 : 1;

    setPosts([...posts, { ...newPost, id: res.data.id ?? newId }]);

    // formu sıfırla
    setNewPost({ title: "", userId: 1 });
  };

  return (
    <div style={{ padding: "16px" }}>
      <Typography
        sx={{ marginTop: 2, maxWidth: 800, marginX: "auto", p: 1 }}
        variant="h5"
        fontWeight="bold"
        gutterBottom
      >
        Postlar
      </Typography>
      <Paper sx={{ marginTop: 2, maxWidth: 800, marginX: "auto", p: 1 }}>
        <Typography variant="h6" gutterBottom>
          Yeni Post Ekle
        </Typography>
        <Stack direction="row" spacing={2}>
          <FormControl sx={{ minWidth: 300 }}>
            <InputLabel>Kullanıcı</InputLabel>
            <Select
              value={users.length > 0 ? newPost.userId : ""}
              // value={newPost.userId}
              label="Kullanıcı"
              onChange={e =>
                setNewPost({ ...newPost, userId: Number(e.target.value) })
              }
            >
              {users.map(user => (
                <MenuItem key={user.id} value={user.id}>
                  {user.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Başlık"
            name="title"
            value={newPost.title}
            onChange={e => setNewPost({ ...newPost, title: e.target.value })}
            fullWidth
          />

          <IconButton
            sx={{
              border: "1px solid gray",
              width: 40,
              height: 40,
            }}
            onClick={handleAddPost}
          >
            <AddIcon />
          </IconButton>
        </Stack>
      </Paper>

      {/* Postlar Tablosu */}
      <TableContainer
        sx={{ marginTop: 2, maxWidth: 800, marginX: "auto", p: 1 }}
        component={Paper}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">Kullanıcı</TableCell>
              <TableCell align="center">ID</TableCell>
              <TableCell align="center">Başlık</TableCell>
              <TableCell align="center">İşlem</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {posts.map(p => (
              <TableRow key={p.id}>
                <TableCell align="center">
                  {users.find(u => u.id === p.userId)?.name ||
                    `User ${p.userId}`}
                </TableCell>
                <TableCell align="center">{p.id}</TableCell>
                <TableCell align="center">
                  {editingId === p.id ? (
                    <TextField
                      name="title"
                      value={editForm?.title || ""}
                      onChange={handleEditChange}
                      size="small"
                    />
                  ) : (
                    p.title
                  )}
                </TableCell>
                <TableCell align="center">
                  {editingId === p.id ? (
                    <>
                      <IconButton onClick={onSaveEdit}>
                        <DoneIcon />
                      </IconButton>
                      <IconButton onClick={onRevert}>
                        <CloseIcon />
                      </IconButton>
                    </>
                  ) : (
                    <>
                      <IconButton
                        onClick={() => onToggleEditMode(p)}
                        aria-label="edit"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => handleDelete(p.id)}
                        aria-label="delete"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Posts;
