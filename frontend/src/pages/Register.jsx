import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const handleRegister = async () => {
  console.log("===== HANDLE REGISTER STARTED =====");

  try {
    console.log("Sending request...");

    const response = await api.post("/register", {
      full_name: fullName,
      age: Number(age),
      email: email,
      password: password,
    });

    console.log("SUCCESS");
    console.log(response);

    alert("Registration Successful!");

    navigate("/");

  } catch (error) {
    console.log("ERROR OCCURRED");
    console.log(error);

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Data:", error.response.data);
    }

    alert("Request Failed");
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
      overflow: "hidden",
      position: "relative",
      p: 3,
    }}
  >
    {/* Background Glow */}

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
        opacity: .5,
      }}
    />

    <Box
      sx={{
        position: "absolute",
        width: 320,
        height: 320,
        borderRadius: "50%",
        background: "#66BB6A",
        filter: "blur(120px)",
        bottom: -70,
        right: -70,
        opacity: .4,
      }}
    />

    <Paper
      elevation={15}
      sx={{
        width: "90%",
        maxWidth: 1250,
        display: "flex",
        overflow: "hidden",
        borderRadius: 5,
        background: "rgba(255,255,255,.95)",
        backdropFilter: "blur(10px)",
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
            maxWidth: 480,
            backgroundColor: "rgba(255,255,255,.3)",
            backdropFilter: "blur(12px)",
            borderRadius: 5,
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

        <Box
          width="100%"
          maxWidth={450}
        >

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
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            Stress Management
          </Typography>

          <Typography
            align="center"
            color="text.secondary"
            sx={{
              mb: 4,
            }}
          >
            Balance your mind. Better your life.
          </Typography>

          <Typography
            variant="h3"
            align="center"
            fontWeight="bold"
            sx={{
              color: "#1B4332",
            }}
          >
            Create Account
          </Typography>

          <Typography
            align="center"
            color="text.secondary"
            sx={{
              mb: 4,
            }}
          >
            Join us and begin your wellness journey
          </Typography>

          <TextField
            label="Full Name"
            fullWidth
            margin="normal"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <TextField
            label="Age"
            type="number"
            fullWidth
            margin="normal"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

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
            sx={{
              mt: 4,
              py: 1.8,
              fontWeight: "bold",
              fontSize: 18,
              borderRadius: 3,
              background:
                "linear-gradient(90deg,#2e7d32,#43a047)",

              "&:hover": {
                background:
                  "linear-gradient(90deg,#1b5e20,#2e7d32)",
              },
            }}
            onClick={handleRegister}
          >
            Register
          </Button>

          <Typography
            align="center"
            sx={{
              mt: 4,
            }}
          >
            Already have an account?{" "}

            <Link
              to="/"
              style={{
                textDecoration: "none",
                color: "#2e7d32",
                fontWeight: "bold",
              }}
            >
              Login
            </Link>

          </Typography>

        </Box>

      </Box>

    </Paper>

  </Box>
);
}

export default Register;