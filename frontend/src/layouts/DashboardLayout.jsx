import { Box } from "@mui/material";

import Sidebar from "../components/Sidebar";

import Header from "../components/Header";

function DashboardLayout({ children }) {

  return (

    <Box
      sx={{
        display: "flex",

        background:
          "linear-gradient(135deg,#F8FFF7,#E8F5E9)",

        minHeight: "100vh",
      }}
    >

      <Sidebar />

      <Box
        sx={{

          flexGrow: 1,

          display: "flex",

          flexDirection: "column",

        }}
      >

        <Header />

        <Box
          sx={{

            p:4,

            background:
              "linear-gradient(135deg,#F8FFF7,#EDF7ED)",

            minHeight:"100vh",

          }}
        >

          {children}

        </Box>

      </Box>

    </Box>

  );

}

export default DashboardLayout;