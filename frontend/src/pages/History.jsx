import { useEffect, useState } from "react";
import api from "../services/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar
} from "recharts";
import {
  Typography,
  Paper,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
} from "@mui/material";

import DashboardLayout from "../layouts/DashboardLayout";

function History() {

  const [history, setHistory] = useState([]);
  const [open, setOpen] = useState(false);
  const [recommendation, setRecommendation] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [range, setRange] = useState("today");

  useEffect(() => {

  fetchHistory();

  fetchAnalysis(range);

}, [range]);

  const fetchHistory = async () => {

    try {

      // Temporary user id
      const userId = localStorage.getItem("user_id");

      const response = await api.get(`/history/${userId}`);

      setHistory(response.data);

    }

    catch (error) {

      console.log(error);

    }

  };
  const handleViewRecommendation = async (assessmentId) => {

  try {

    const response = await api.get(
      `/recommendation/${assessmentId}`
    );

    setRecommendation(response.data.recommendation);

    setOpen(true);

  }

  catch (error) {

    console.log(error);

  }

};
const fetchAnalysis = async (selectedRange) => {

  try {

    const userId = localStorage.getItem("user_id");

    const response = await api.get(
      `/history-analysis/${userId}/${selectedRange}`
    );

    setAnalysis(response.data);

  }

  catch (error) {

    console.log(error);

  }

};
const lineData =
  analysis
    ? analysis.labels.map((label, index) => ({

        date: label,

        stress: analysis.stress_scores[index],

        sleep: analysis.sleep[index],

        work: analysis.work[index]

      }))
    : [];
const pieData = analysis
? [

{
name: "Low",

value: analysis.stress_levels.filter(
x => x === "Low"
).length
},

{
name: "Moderate",

value: analysis.stress_levels.filter(
x => x === "Moderate"
).length
},

{
name: "High",

value: analysis.stress_levels.filter(
x => x === "High"
).length
},

{
name: "Severe",

value: analysis.stress_levels.filter(
x => x === "Severe"
).length
}

]
: [];
const COLORS = [
  "#4caf50", // Low
  "#bd0c27", // Moderate
  "#f985", // High
  "#95b027"  // Severe
];


 return (

  <DashboardLayout>

    <Typography
  variant="h4"
  fontWeight={800}
  color="#1B5E20"
  sx={{
    mb: 1,
    letterSpacing: 0.5,
  }}
>
  Stress Trend Analysis
</Typography>

<Typography
  sx={{
    mb: 4,
    fontSize: "1.15rem",
    fontWeight: 500,
    color: "#5F6368",
  }}
>
  The following charts summarize your previous assessments based on the selected time period.
</Typography>

    {/* ============================= */}
    {/* Range Buttons */}
    {/* ============================= */}

    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 4
      }}
    >

     <Button
variant={range==="today"?"contained":"outlined"}
onClick={()=>setRange("today")}
sx={{
borderRadius:"30px",
px:4,
fontWeight:"bold",
backgroundColor:
range==="today"
? "#2E7D32"
: "transparent",

color:
range==="today"
? "white"
: "#2E7D32",

borderColor:"#2E7D32",

"&:hover":{
background:"#1B5E20",
color:"white"
}
}}
>
Today
</Button>

      <Button
        variant={range === "week" ? "contained" : "outlined"}
        onClick={() => setRange("week")}
        sx={{
borderRadius:"30px",
px:4,
fontWeight:"bold",
backgroundColor:
range==="today"
? "#2E7D32"
: "transparent",

color:
range==="today"
? "white"
: "#2E7D32",

borderColor:"#2E7D32",

"&:hover":{
background:"#1B5E20",
color:"white"
}
}}
      >
        This Week
      </Button>

      <Button
        variant={range === "month" ? "contained" : "outlined"}
        onClick={() => setRange("month")}
        sx={{
borderRadius:"30px",
px:4,
fontWeight:"bold",
backgroundColor:
range==="today"
? "#2E7D32"
: "transparent",

color:
range==="today"
? "white"
: "#2E7D32",

borderColor:"#2E7D32",

"&:hover":{
background:"#1B5E20",
color:"white"
}
}}
      >
        This Month
      </Button>

    </Box>

    {/* ============================= */}
    {/* Charts */}
    {/* ============================= */}

   {analysis && (

  <Grid container spacing={3} sx={{ mb: 5 }}>

    {/* ================= Line Chart ================= */}

    <Grid size={{ xs: 12, md: 4 }}>

      <Paper
        elevation={6}
        sx={{
          p: 3,
          borderRadius: 4,
          height: 420,
          transition: "0.3s",

          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: 10,
          }
        }}
      >

        <Typography
          variant="h6"
          fontWeight="bold"
          color="#1565C0"
          align="center"
          sx={{ mb: 2 }}
        >
          📈 Stress Score Trend
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <LineChart data={lineData}>

            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="stress"
              stroke="#2962FF"
              strokeWidth={4}
              dot={{
                fill: "#2962FF",
                r: 6
              }}
              activeDot={{
                r: 8
              }}
            />

          </LineChart>

        </ResponsiveContainer>

      </Paper>

    </Grid>

    {/* ================= Pie Chart ================= */}

    <Grid size={{ xs: 12, md: 4 }}>

      <Paper
        elevation={6}
        sx={{
          p: 3,
          borderRadius: 4,
          height: 420,
          transition: "0.3s",

          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: 10,
          }
        }}
      >

        <Typography
          variant="h6"
          fontWeight="bold"
          color="#E65100"
          align="center"
          sx={{ mb: 2 }}
        >
          🥧 Stress Distribution
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <PieChart>

            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              innerRadius={55}
              paddingAngle={5}
              label
            >

              {pieData.map((entry, index) => (

                <Cell
                  key={index}
                  fill={
                    [
                      "#4CAF50",
                      "#FFC107",
                      "#FF7043",
                      "#8E24AA"
                    ][index]
                  }
                />

              ))}

            </Pie>

            <Legend />

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </Paper>

    </Grid>

    {/* ================= Bar Chart ================= */}

    <Grid size={{ xs: 12, md: 4 }}>

      <Paper
        elevation={6}
        sx={{
          p: 3,
          borderRadius: 4,
          height: 420,
          transition: "0.3s",

          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: 10,
          }
        }}
      >

        <Typography
          variant="h6"
          fontWeight="bold"
          color="#2E7D32"
          align="center"
          sx={{ mb: 2 }}
        >
          💤 Sleep vs Work
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <BarChart data={lineData}>

            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="sleep"
              fill="#00ACC1"
              radius={[8,8,0,0]}
            />

            <Bar
              dataKey="work"
              fill="#FF7043"
              radius={[8,8,0,0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </Paper>

    </Grid>

  </Grid>

)}
    <Typography
  variant="h4"
  fontWeight={800}
  color="#1B5E20"
  sx={{
    mt: 5,
    mb: 1,
    letterSpacing: 0.5,
  }}
>
  Previous Assessment Records
</Typography>

<Typography
  sx={{
    mb: 3,
    fontSize: "1.15rem",
    fontWeight: 500,
    color: "#5F6368",
  }}
>
  Review your previous stress assessments and view the recommendations provided for each session.
</Typography>

    {/* ============================= */}
    {/* History Cards */}
    {/* ============================= */}

 {history.map((item) => (

  <Paper
    key={item.id}
    elevation={6}
    sx={{
      p: 3,
      mb: 3,
      borderRadius: 4,
      borderLeft: "8px solid #2E7D32",
      background: "linear-gradient(to right,#ffffff,#F8FFF6)",
      transition: "0.3s",

      "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: 10,
      },
    }}
  >

    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >

      <Box>

        <Typography
          variant="h6"
          fontWeight="bold"
          color="#1B5E20"
        >
           <b>Date :</b> {new Date(item.created_at).toLocaleDateString()}
        </Typography>

        <Typography sx={{ mt: 2 }}>
          <b>Stress Score :</b> {item.stress_score}
        </Typography>

        <Typography sx={{ mt: 2 }}>
         <b>Stress Level :</b>

          <Box
            component="span"
            sx={{
              ml: 1,
              px: 2,
              py: 0.5,
              borderRadius: 5,
              color: "white",
              fontWeight: "bold",

              backgroundColor:
                item.stress_level === "Low"
                  ? "#43A047"
                  : item.stress_level === "Moderate"
                  ? "#FB8C00"
                  : item.stress_level === "High"
                  ? "#E53935"
                  : "#8E24AA",
            }}
          >
            {item.stress_level}
          </Box>

        </Typography>

      </Box>

      <Button
        variant="contained"
        onClick={() => handleViewRecommendation(item.id)}
        sx={{
          mt: { xs: 3, md: 0 },

          background:
            "linear-gradient(90deg,#2E7D32,#66BB6A)",

          px: 4,

          py: 1.2,

          borderRadius: 10,

          fontWeight: "bold",

          textTransform: "none",

          boxShadow: 4,

          "&:hover": {
            background:
              "linear-gradient(90deg,#1B5E20,#43A047)",
          },
        }}
      >
        View Recommendation
      </Button>

    </Box>

  </Paper>

))}

    {/* ============================= */}
    {/* Recommendation Dialog */}
    {/* ============================= */}

   <Dialog
  open={open}
  onClose={() => setOpen(false)}
  fullWidth
  maxWidth="md"
>

  <DialogTitle
    sx={{
      background:
        "linear-gradient(90deg,#2E7D32,#66BB6A)",
      color: "white",
      fontWeight: "bold",
      fontSize: 26,
      textAlign: "center",
    }}
  >
    🩺 Personalized Recommendation
  </DialogTitle>

  <DialogContent
    sx={{
      p: 4,
      background: "#F9FFF8",
    }}
  >

    <Paper
      elevation={0}
      sx={{
        p: 3,
        mt: 2,
        borderRadius: 3,
        background: "#ffffff",
        borderLeft: "6px solid #43A047",
      }}
    >

      <Typography
        sx={{
          whiteSpace: "pre-line",
          fontSize: 17,
          lineHeight: 2,
          color: "#444",
        }}
      >
        {recommendation}
      </Typography>

    </Paper>

  </DialogContent>

  <DialogActions
    sx={{
      p: 3,
      justifyContent: "center",
      background: "#F9FFF8",
    }}
  >

    <Button
      variant="contained"
      onClick={() => setOpen(false)}
      sx={{
        background:
          "linear-gradient(90deg,#2E7D32,#66BB6A)",
        px: 5,
        py: 1,
        borderRadius: 10,
        textTransform: "none",
        fontWeight: "bold",

        "&:hover": {
          background:
            "linear-gradient(90deg,#1B5E20,#43A047)",
        },
      }}
    >
      Close
    </Button>

  </DialogActions>

</Dialog>

  </DashboardLayout>

);

}
export default History;