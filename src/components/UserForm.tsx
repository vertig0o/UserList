import { useState, useEffect } from "react";
import type { User, UserFormProps } from "../types";
import {
  Box,
  TextField,
  Button,
  Stack,
  Typography,
  Paper,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
const UserForm = ({ selectedUser, onSave, onCancel }: UserFormProps) => {
  const [formData, setFormData] = useState<User>({
    name: "",
    username: "",
    email: "",
  });

  useEffect(() => {
    if (selectedUser) setFormData(selectedUser);
    else setFormData({ name: "", username: "", email: "" });
  }, [selectedUser]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ name: "", username: "", email: "" });
  };

  return (
    <Paper
      elevation={3}
      sx={{ marginTop: 2, maxWidth: 800, marginX: "auto", p: 1 }}
    >
      <Typography variant="h6" gutterBottom>
        {formData.id ? "Kullanıcı Düzenle" : "Yeni Kullanıcı Ekle"}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Ad"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Kullanıcı Adı"
          name="username"
          value={formData.username}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
        />

        <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
          <Button endIcon={<SaveIcon />} type="submit" variant="contained">
            Kaydet
          </Button>
          <Button
            endIcon={<CloseIcon />}
            type="button"
            variant="contained"
            onClick={() => {
              setFormData({ name: "", username: "", email: "" });
              onCancel();
            }}
          >
            İptal
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
};

export default UserForm;
