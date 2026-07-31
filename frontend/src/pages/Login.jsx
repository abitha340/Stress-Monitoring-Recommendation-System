import { Link } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {

  try {

    const response = await api.post("/login", {
      email: email,
      password: password,
    });

    alert(response.data.message);

    console.log(response.data);
    localStorage.setItem(
  "user_id",
  response.data.user.id
);

localStorage.setItem(
  "user_name",
  response.data.user.full_name
);

    navigate("/dashboard");

  } catch (error) {

    console.error(error);

    if (error.response) {
      alert(error.response.data.detail);
    } else {
      alert("Unable to connect to server.");
    }

  }

};

 return (
  <Box
    sx={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background:
        "linear-gradient(135deg,#0f5132 0%, #2e7d32 35%, #81c784 100%)",
      position: "relative",
      overflow: "hidden",
      p: 3,
    }}
  >
    {/* Background Blur Effects */}

    <Box
      sx={{
        position: "absolute",
        width: 350,
        height: 350,
        borderRadius: "50%",
        background: "#A5D6A7",
        filter: "blur(120px)",
        top: -80,
        left: -80,
        opacity: 0.5,
      }}
    />

    <Box
      sx={{
        position: "absolute",
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "#66BB6A",
        filter: "blur(120px)",
        bottom: -70,
        right: -70,
        opacity: 0.4,
      }}
    />

    <Paper
      elevation={15}
      sx={{
        width: "90%",
        maxWidth: 1200,
        display: "flex",
        overflow: "hidden",
        borderRadius: 5,
        background: "rgba(255,255,255,.96)",
        backdropFilter: "blur(12px)",
        boxShadow: "0px 25px 60px rgba(0,0,0,0.25)",
      }}
    >
      {/* LEFT SIDE */}

      <Box
        sx={{
          width: "50%",
          backgroundImage:
            "url('https://img.magnific.com/free-photo/spring-floral-border-background-green-with-leaf-watercolor-illustration_53876-126807.jpg?semt=ais_test_b&w=740&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 5,
        }}
      >
        <Box
          component="img"
          src="https://img.magnific.com/free-vector/organic-flat-people-meditating-illustration_23-2148906556.jpg?semt=ais_test_b&w=740&q=80"
          sx={{
            width: "90%",
            maxWidth: 500,
            borderRadius: 5,
            backgroundColor: "rgba(255,255,255,.35)",
            backdropFilter: "blur(10px)",
            p: 2,
          }}
        />
      </Box>

      {/* RIGHT SIDE */}

      <Box
        sx={{
          width: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 6,
        }}
      >
        <Box width="100%" maxWidth={430}>
          <Typography
            align="center"
            sx={{
              fontSize: 48,
            }}
          >
            🌿
          </Typography>

          <Typography
  align="center"
  sx={{
    fontSize: {
      xs: "2.2rem",
      md: "3rem",
    },
    fontWeight: 900,
    color: "#1B5E20",
    letterSpacing: "1.2px",
    textTransform: "uppercase",
    fontFamily: "'Poppins', sans-serif",
    textShadow: "2px 2px 8px rgba(76,175,80,0.25)",
    mb: 1,
  }}
>
  Stress Management
</Typography>

          <Typography
            align="center"
            color="text.secondary"
            sx={{ mb: 5 }}
          >
            Balance your mind. Better your life.
          </Typography>

          <Typography
            variant="h3"
            align="center"
            fontWeight="bold"
            sx={{
              mb: 1,
              color: "#1b4332",
            }}
          >
            Welcome 
          </Typography>

          <Typography
            align="center"
            color="text.secondary"
            sx={{ mb: 5 }}
          >
            Login to continue your wellness journey
          </Typography>

          <TextField
            label="Email Address"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            variant="contained"
            fullWidth
            onClick={handleLogin}
            sx={{
              mt: 4,
              py: 1.8,
              borderRadius: 3,
              fontSize: 18,
              fontWeight: "bold",
              background:
                "linear-gradient(90deg,#2e7d32,#43a047)",
              boxShadow:
                "0 10px 25px rgba(46,125,50,.35)",

              "&:hover": {
                background:
                  "linear-gradient(90deg,#1b5e20,#2e7d32)",
              },
            }}
          >
            Login
          </Button>

          <Typography
            align="center"
            sx={{
              mt: 4,
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#2e7d32",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Register
            </Link>
          </Typography>
        </Box>
      </Box>
    </Paper>
  </Box>
);
}

export default Login;