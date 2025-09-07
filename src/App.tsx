import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Posts from "./pages/Posts";
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import EmailIcon from "@mui/icons-material/Email";
function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            List App
          </Typography>
          <Box>
            <Button color="inherit" component={Link} to="/">
              <HomeIcon /> Anasayfa
            </Button>
            <Button color="inherit" component={Link} to="/users">
              <PeopleIcon /> Kullanıcılar
            </Button>
            <Button color="inherit" component={Link} to="/posts">
              <EmailIcon /> Postlar
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/posts" element={<Posts />} />
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
