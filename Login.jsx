// src/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword, connectAuthEmulator } from "firebase/auth";
import { Box, TextField, Button, Typography, Paper, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const auth = getAuth();
  connectAuthEmulator(auth, "http://127.0.0.1:9099"); // Auth Emulator

  const handleLogin = async () => {
    setError("");
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Role-based redirection (emulator users)
      if (user.email === "admin@salespro.com") {
        navigate("/reports"); // Admin dashboard
      } else if (user.email === "sales@salespro.com") {
        navigate("/sales"); // Salesperson dashboard
      } else {
        navigate("/"); // Default
      }
    } catch (err) {
      setError("Invalid email or password. Make sure you are using emulator credentials.");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #6a11cb, #2575fc)",
        padding: 2,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          padding: 4,
          width: { xs: "100%", sm: 400 },
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          backgroundColor: "#fff",
        }}
      >
        <Typography variant="h5" align="center" gutterBottom sx={{ fontWeight: "bold" }}>
          SalesPro Login
        </Typography>

        {error && (
          <Typography color="error" align="center">
            {error}
          </Typography>
        )}

        <TextField
          label="Email"
          type="email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          variant="outlined"
        />

        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          variant="outlined"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 1, py: 1.5, fontWeight: "bold" }}
          onClick={handleLogin}
        >
          Login
        </Button>

        <Typography variant="body2" align="center" color="textSecondary">
          Use emulator credentials: <br />
          Admin: admin@salespro.com / password <br />
          Sales: sales@salespro.com / password
        </Typography>
      </Paper>
    </Box>
  );
}
