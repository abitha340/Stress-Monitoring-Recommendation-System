import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

function DailyAssessment() {
  const [sleepDuration, setSleepDuration] = useState("");
  const [workDuration, setWorkDuration] = useState("");
  const [moodLevel, setMoodLevel] = useState("");
  const [screenTime, setScreenTime] = useState("");
  const [activityType, setActivityType] = useState("");
  const [activityDuration, setActivityDuration] = useState("");
  const [heartRate, setHeartRate] = useState("");
  const [spo2, setSpo2] = useState("");
  const [result, setResult] = useState(null);

  const handleAssessment = async () => {
    try {
      const response = await api.post("/assessment", {
        user_id: Number(localStorage.getItem("user_id")),
        sleep_duration: Number(sleepDuration),
        work_duration: Number(workDuration),
        mood_level: moodLevel,
        screen_time: Number(screenTime),
        physical_activity_type: activityType,
        physical_activity_duration: Number(activityDuration),
        heart_rate: Number(heartRate),
        spo2: Number(spo2),
      });

      setResult(response.data);

    } catch (error) {
      console.log(error);
      alert("Assessment Failed");
    }
  };

  return (
    <DashboardLayout>
      <Paper
        elevation={4}
        sx={{
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          Daily Stress Assessment
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Fill today's details to calculate your stress level.
        </Typography>

        <Grid container spacing={3}>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Sleep Duration (Hours)"
              fullWidth
              type="number"
              value={sleepDuration}
              onChange={(e) => setSleepDuration(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Work Duration (Hours)"
              fullWidth
              type="number"
              value={workDuration}
              onChange={(e) => setWorkDuration(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              label="Mood Level"
              fullWidth
              value={moodLevel}
              onChange={(e) => setMoodLevel(e.target.value)}
            >
              <MenuItem value="low">
                Low (Feeling Stressed / Down)
              </MenuItem>

              <MenuItem value="medium">
                Medium (Feeling Neutral)
              </MenuItem>

              <MenuItem value="happy">
                Happy (Feeling Positive)
              </MenuItem>

            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Screen Time (Hours)"
              fullWidth
              type="number"
              value={screenTime}
              onChange={(e) => setScreenTime(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              label="Physical Activity"
              fullWidth
              value={activityType}
              onChange={(e) => setActivityType(e.target.value)}
            >
              <MenuItem value="walking">
                Walking
              </MenuItem>

              <MenuItem value="jogging">
                Jogging
              </MenuItem>

              <MenuItem value="running">
                Running
              </MenuItem>

              <MenuItem value="cycling">
                Cycling
              </MenuItem>

              <MenuItem value="pushups">
                Push-ups
              </MenuItem>

              <MenuItem value="jumping">
                Jumping Rope
              </MenuItem>

              <MenuItem value="yoga">
                Yoga
              </MenuItem>

              <MenuItem value="other">
                Other Physical Activity
              </MenuItem>

            </TextField>
          </Grid>

          <Grid size={{xs:12,md:6}}>
            <TextField
              label="Activity Duration (Minutes)"
              fullWidth
              type="number"
              value={activityDuration}
              onChange={(e) => setActivityDuration(e.target.value)}
            />
          </Grid>

          <Grid size={{xs:12,md:6}}>
            <TextField
              label="Heart Rate (BPM)"
              fullWidth
              type="number"
              value={heartRate}
              onChange={(e) => setHeartRate(e.target.value)}
            />
          </Grid>

          <Grid size={{xs:12,md:6}}>
            <TextField
              label="SpO₂ (%)"
              fullWidth
              type="number"
              value={spo2}
              onChange={(e) => setSpo2(e.target.value)}
            />
          </Grid>

        </Grid>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 5,
          }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={handleAssessment}
            sx={{
              width: "250px",
            }}
          >
            Calculate Stress
          </Button>
        </Box>

        {/* Result Section */}
        {result && (

<Paper
elevation={8}
sx={{
mt:5,
p:4,
borderRadius:5,
background:
"linear-gradient(135deg,#F1F8E9,#ffffff)"
}}
>

<Typography
variant="h4"
fontWeight="bold"
align="center"
color="#1B5E20"
>

🎯 Assessment Result

</Typography>

<Box
sx={{
display:"flex",
justifyContent:"center",
mt:4,
mb:4
}}
>

<Box
sx={{
width:170,
height:170,
borderRadius:"50%",
background:
"linear-gradient(135deg,#43A047,#1B5E20)",

display:"flex",
flexDirection:"column",
justifyContent:"center",
alignItems:"center",

color:"white",

boxShadow:8
}}
>

<Typography
variant="h2"
fontWeight="bold"
>

{result.stress_score}

</Typography>

<Typography>

Score

</Typography>

</Box>

</Box>

<Typography
variant="h4"
align="center"
fontWeight="bold"
color="#D32F2F"
>

{result.stress_level}

</Typography>

<Typography
align="center"
color="text.secondary"
sx={{mb:4}}
>

Your stress level has been successfully analyzed.

</Typography>

<Paper
elevation={2}
sx={{
p:3,
borderRadius:4,
background:"#ffffff"
}}
>

<Typography
variant="h5"
fontWeight="bold"
color="#1B5E20"
mb={2}
>

🌿 Personalized Recommendations

</Typography>

{result.recommendations.map((item,index)=>(

<Box
key={index}
sx={{
display:"flex",
alignItems:"center",
mb:2
}}
>

<Typography
sx={{
fontSize:22,
mr:2,
color:"#43A047"
}}
>

✔

</Typography>

<Typography>

{item}

</Typography>

</Box>

))}

</Paper>

</Paper>

)}
      </Paper>
    </DashboardLayout>
  );
}

export default DailyAssessment;