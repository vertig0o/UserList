import { Link } from "react-router-dom";
import { Button, Box, Typography, Stack } from "@mui/material";

const Home = () => (
  <Box
    display="flex"
    flexDirection="column"
    alignItems="center"
    justifyContent="center"
    sx={{ minHeight: "80vh", gap: 4 }}
  >
    <Typography variant="h3" fontWeight="bold">
      Anasayfa
    </Typography>

    <Stack direction={{ xs: "column", sm: "row" }} spacing={4}>
      <Button
        component={Link}
        to="/users"
        variant="contained"
        color="primary"
        size="large"
        sx={{ px: 6, py: 3, borderRadius: 3 }}
      >
        Kullanıcılar
      </Button>

      <Button
        component={Link}
        to="/posts"
        variant="contained"
        color="secondary"
        size="large"
        sx={{ px: 6, py: 3, borderRadius: 3 }}
      >
        Postlar
      </Button>
    </Stack>
  </Box>
);

export default Home;
