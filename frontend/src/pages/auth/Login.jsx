import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, clearAuthError } from "../../features/auth/authSlice";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
  CircularProgress
} from "@mui/material";
import EngineeringIcon from "@mui/icons-material/Engineering";

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthError());
    if (token) {
      navigate("/dashboard");
    }
  }, [token, navigate, dispatch]);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (credentials.email && credentials.password) {
  //     dispatch(loginUser(credentials));
  //   }
  // };

  const handleSubmit = (e) => {
  e.preventDefault();

  console.log("Submit clicked");
  console.log(credentials);

  if (credentials.email && credentials.password) {
    console.log("Dispatching login...");
    dispatch(loginUser(credentials));
  } else {
    console.log("Email or password missing");
  }
};

  return (
    <Box
      sx={{
        backgroundColor: "primary.main",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Industrial Locomotive Vector Overlay */}
      <Box
        component="svg"
        viewBox="0 0 100 100"
        sx={{
          position: "absolute",
          bottom: -20,
          left: 0,
          right: 0,
          opacity: 0.04,
          fill: "#FFF",
          pointerEvents: "none"
        }}
      >
        <path d="M0 90 L100 90 M0 93 L100 93 M10 90 L15 80 L85 80 L90 90 Z" />
      </Box>

      <Container maxWidth="xs">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3, textAlign: "center" }}>
          <Box display="flex" justifyContent="center" mb={2}>
            <Box
              sx={{
                backgroundColor: "secondary.main",
                borderRadius: "50%",
                p: 2,
                display: "flex"
              }}
            >
              <EngineeringIcon sx={{ fontSize: 40, color: "primary.main" }} />
            </Box>
          </Box>

          <Typography variant="h5" color="primary" gutterBottom>
            BLW Varanasi
          </Typography>
          <Typography variant="body2" color="textSecondary" mb={3}>
            AI Maintenance Ticket Management System
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2, textAlign: "left" }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Railnet Email ID"
              name="email"
              autoComplete="email"
              autoFocus
              value={credentials.email}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Access Code / Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={credentials.password}
              onChange={handleChange}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{
                mt: 3,
                mb: 2,
                backgroundColor: "primary.main",
                "&:hover": { backgroundColor: "primary.light" }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Verify Identity"}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;