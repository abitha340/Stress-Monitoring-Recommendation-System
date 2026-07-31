import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";

import {
  Paper,
  Typography,
  Avatar,
  Box,
  Button,
  Divider,
  Chip,
} from "@mui/material";
import {
  Person,
  Cake,
  Email,
  Edit,
  Logout,
} from "@mui/icons-material";


function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    fetchProfile();

  }, []);

  const fetchProfile = async () => {

    try {

      const userId = localStorage.getItem("user_id");

      const response = await api.get(`/profile/${userId}`);

      setUser(response.data);

    }

    catch (error) {

      console.log(error);

    }

  };
  const navigate = useNavigate();

const handleLogout = () => {

  localStorage.removeItem("user_id");

  navigate("/");

};

  if (!user) {

    return (

      <DashboardLayout>

        <Typography variant="h5">
          Loading Profile...
        </Typography>

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

     <Paper
  elevation={8}
  sx={{
    maxWidth: 760,
    mx: "auto",
    p: 5,
    borderRadius: 5,
    background:
      "linear-gradient(145deg,#ffffff,#f8fff8)",
    boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
    border: "1px solid #E8F5E9",
  }}
>

  {/* Heading */}

  <Typography
    variant="h3"
    align="center"
    fontWeight="bold"
    color="#1B5E20"
  >
    My Profile
  </Typography>

  <Typography
    align="center"
    sx={{
      mt:1,
      mb:4,
      color:"#607D8B",
      fontSize:"18px"
    }}
  >
    Manage your personal information and account settings.
  </Typography>

  {/* Avatar */}

  <Avatar
    src="https://cdn-icons-png.flaticon.com/512/4203/4203951.png"
    sx={{
      width:140,
      height:140,
      mx:"auto",
      border:"5px solid #A5D6A7",
      boxShadow:"0 8px 20px rgba(0,0,0,0.15)",
    }}
  />

  <Typography
    variant="h4"
    align="center"
    fontWeight="bold"
    mt={3}
    color="#1B5E20"
  >
    {user.full_name}
  </Typography>

  <Typography
    align="center"
    color="text.secondary"
    sx={{ mb:2 }}
  >
    {user.email}
  </Typography>

  <Box
    sx={{
      display:"flex",
      justifyContent:"center",
      mb:4
    }}
  >
    <Chip
      label="Active User"
      color="success"
      sx={{
        fontWeight:"bold",
        px:1,
        fontSize:"15px"
      }}
    />
  </Box>

  <Divider sx={{ mb:4 }} />

  {/* Details */}

  <Box
    sx={{
      display:"flex",
      flexDirection:"column",
      gap:3,
    }}
  >

    <Paper
      elevation={2}
      sx={{
        p:2.5,
        borderRadius:3,
        background:"#F8FFF8",
      }}
    >
      <Typography
        color="#2E7D32"
        fontWeight="bold"
        mb={1}
      >
        <Person sx={{ mr:1, verticalAlign:"middle" }}/>
        Full Name
      </Typography>

      <Typography
        variant="h6"
      >
        {user.full_name}
      </Typography>
    </Paper>

    <Paper
      elevation={2}
      sx={{
        p:2.5,
        borderRadius:3,
        background:"#F8FFF8",
      }}
    >
      <Typography
        color="#2E7D32"
        fontWeight="bold"
        mb={1}
      >
        <Cake sx={{ mr:1, verticalAlign:"middle" }}/>
        Age
      </Typography>

      <Typography
        variant="h6"
      >
        {user.age} Years
      </Typography>
    </Paper>

    <Paper
      elevation={2}
      sx={{
        p:2.5,
        borderRadius:3,
        background:"#F8FFF8",
      }}
    >
      <Typography
        color="#2E7D32"
        fontWeight="bold"
        mb={1}
      >
        <Email sx={{ mr:1, verticalAlign:"middle" }}/>
        Email Address
      </Typography>

      <Typography
        variant="h6"
      >
        {user.email}
      </Typography>
    </Paper>

  </Box>

  <Divider sx={{ my:4 }} />

  {/* Buttons */}

  <Box
    sx={{
      display:"flex",
      justifyContent:"center",
      gap:3
    }}
  >

    <Button
      variant="contained"
      startIcon={<Edit />}
      sx={{
        px:5,
        py:1.4,
        borderRadius:3,
        fontWeight:"bold",
        background:
          "linear-gradient(45deg,#2E7D32,#43A047)",

        "&:hover":{
          background:
          "linear-gradient(45deg,#1B5E20,#2E7D32)"
        }
      }}
    >
      Edit Profile
    </Button>

    <Button
      variant="outlined"
      color="error"
      startIcon={<Logout />}
      onClick={handleLogout}
      sx={{
        px:5,
        py:1.4,
        borderRadius:3,
        fontWeight:"bold",
      }}
    >
      Logout
    </Button>

  </Box>

</Paper>

    </DashboardLayout>

  );

}

export default Profile;