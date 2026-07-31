import {
  Box,
  Typography,
} from "@mui/material";

function Header() {

  return (

    <Box
      sx={{
        minHeight: 110,          // Increased from 80/90
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",

        px: 5,
        py: 2,                   // Adds top & bottom spacing

        background:
          "linear-gradient(90deg,#1B5E20,#2E7D32,#43A047)",

        boxShadow: "0 6px 18px rgba(0,0,0,0.15)",

        color: "#fff",
      }}
    >

      <Box>

        <Typography
          sx={{
            fontSize: "2.4rem",
            fontWeight: 900,
            color: "#fff",
            letterSpacing: "1px",
            lineHeight: 1.2,
          }}
        >
          🌿 Stress Management System
        </Typography>

        <Typography
          sx={{
            color: "#E8F5E9",
            fontSize: "1rem",
            mt: 1,
            fontWeight: 400,
          }}
        >
          Your Daily Companion for Better Mental Wellness
        </Typography>

      </Box>

      <Box
        sx={{
          bgcolor: "rgba(255,255,255,0.18)",
          px: 3,
          py: 1.3,
          borderRadius: "30px",
          backdropFilter: "blur(10px)",
        }}
      >
        <Typography
          sx={{
            color: "#fff",
            fontWeight: 700,
            fontSize: "16px",
          }}
        >
          🌞 Stay Positive
        </Typography>
      </Box>

    </Box>

  );

}

export default Header;