import { useEffect, useState } from "react";
import {
  Grid,
  Paper,
  Typography,
  Box,
} from "@mui/material";

import {
  Favorite,
  Hotel,
  DirectionsRun,
  Psychology,
  History,
  Person,
} from "@mui/icons-material";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function Dashboard() {

  const [data, setData] = useState(null);

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard = async () => {

    try {

      const userId = localStorage.getItem("user_id");

const response = await api.get(
    `/dashboard/${userId}`
);
      setData(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  if (!data) {

    return (
      <DashboardLayout>
        <Typography variant="h5">
          No Assessment Found
        </Typography>

        <Typography sx={{ mt: 2 }}>
          Please complete today's Daily Assessment.
        </Typography>
      </DashboardLayout>
    );

  }

  return (

    <DashboardLayout>

      <Box sx={{ mb: 4 }}>

  <Typography
    variant="h4"
    fontWeight="bold"
    color="#1B5E20"
  >
    👋 Welcome Back,
    {" "}
    {localStorage.getItem("user_name")}
  </Typography>

  <Typography
    sx={{ mt: 1 }}
    color="text.secondary"
  >
    Here's your mental wellness summary for today.
  </Typography>

</Box>

      <Grid container spacing={3}>

        <Grid size={{ xs: 12, md: 6 }}>
         <Paper
  elevation={5}
  sx={{
    p: 3,
    borderRadius: 4,
    transition: "0.3s",

    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: 8,
    },
  }}
>
           <Typography
  variant="h6"
  color="#2E7D32"
>

  <Favorite
    sx={{
      mr: 1,
      verticalAlign: "middle",
    }}
  />

  Stress Score

</Typography>

            <Typography variant="h3">
              {data.stress_score}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
          <Typography
  variant="h6"
  color="#2E7D32"
>

  <Psychology
    sx={{
      mr: 1,
      verticalAlign: "middle",
    }}
  />

  Stress Level

</Typography>

            <Typography variant="h3">
              {data.stress_level}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography>

<Hotel
sx={{
color:"#43A047",
mr:1
}}
/>
              Sleep : {data.sleep_duration} hrs
            </Typography>

            <Typography>
              Work : {data.work_duration} hrs
            </Typography>

            <Typography>
              Mood : {data.mood_level}
            </Typography>

            <Typography>
              Screen Time : {data.screen_time} hrs
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography>

<DirectionsRun
sx={{
color:"#43A047",
mr:1
}}
/>
              Activity :
              {" "}
              {data.physical_activity_type}
            </Typography>

            <Typography>
              Duration :
              {" "}
              {data.physical_activity_duration}
              {" "}
              mins
            </Typography>

            <Typography>
              Heart Rate :
              {" "}
              {data.heart_rate}
              {" "}
              BPM
            </Typography>

            <Typography>
              SpO₂ :
              {" "}
              {data.spo2}
              %
            </Typography>
          </Paper>
        </Grid>

        <Grid size={12}>
          <Paper sx={{ p: 3 }}>
         <Typography
variant="h6"
gutterBottom
color="#2E7D32"
>

<Psychology
sx={{
mr:1,
verticalAlign:"middle"
}}
/>

Today's Recommendation

</Typography>
            <Typography>
              {data.recommendation}
            </Typography>
          </Paper>
        </Grid>

      </Grid>
     

    </DashboardLayout>

  );

}

export default Dashboard;