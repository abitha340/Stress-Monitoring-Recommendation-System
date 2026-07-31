import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIcon from "@mui/icons-material/Assignment";
import HistoryIcon from "@mui/icons-material/History";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 250;

function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();

  const menus = [

    {
      text: "Dashboard",
      icon: <DashboardIcon />,
      path: "/dashboard",
    },

    {
      text: "Daily Assessment",
      icon: <AssignmentIcon />,
      path: "/daily-assessment",
    },

    {
      text: "History",
      icon: <HistoryIcon />,
      path: "/history",
    },

    {
      text: "Profile",
      icon: <PersonIcon />,
      path: "/profile",
    },

    {
      text: "Logout",
      icon: <LogoutIcon />,
      path: "/",
    },

  ];

  return (

    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",

          background:
            "linear-gradient(180deg,#1B5E20,#2E7D32,#43A047)",

          color: "#fff",

          borderRight: "none",

          boxShadow: "5px 0 20px rgba(0,0,0,0.2)",
        },
      }}
    >

      <Toolbar>

        <Box>

          <Typography
            variant="h6"
            fontWeight="bold"
          >
            🌿 CalmMind
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: "#E8F5E9",
            }}
          >
            Stress Management
          </Typography>

        </Box>

      </Toolbar>

      <List>

        {menus.map((menu) => (

          <ListItemButton

            key={menu.text}

            selected={location.pathname === menu.path}

            onClick={() => navigate(menu.path)}

            sx={{

              mx: 1,

              my: 0.5,

              borderRadius: 2,

              color: "#fff",

              "& .MuiListItemIcon-root": {
                color: "#fff",
              },

              "&.Mui-selected": {
                backgroundColor: "#A5D6A7",
                color: "#1B5E20",

                "& .MuiListItemIcon-root": {
                  color: "#1B5E20",
                },
              },

              "&:hover": {
                backgroundColor: "#66BB6A",
              },
            }}
          >

            <ListItemIcon>

              {menu.icon}

            </ListItemIcon>

            <ListItemText primary={menu.text} />

          </ListItemButton>

        ))}

      </List>

    </Drawer>

  );

}

export default Sidebar;