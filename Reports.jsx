import React from "react";
import {
  Paper,
  Typography,
  Divider,
  Grid,
  Box,
} from "@mui/material";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// DEMO DATA — No Errors
const salesData = [
  { month: "Jan", sales: 3200 },
  { month: "Feb", sales: 4100 },
  { month: "Mar", sales: 3800 },
  { month: "Apr", sales: 5200 },
  { month: "May", sales: 6100 },
  { month: "Jun", sales: 7000 },
];

const topProducts = [
  { name: "Pure Water", sold: 450 },
  { name: "Bread", sold: 320 },
  { name: "Yoghurt", sold: 280 },
  { name: "Rice", sold: 190 },
  { name: "Tomato", sold: 150 },
];

export default function Reports() {
  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        📊 Sales Reports Dashboard
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Grid container spacing={3}>
        {/* Monthly Sales Line Chart */}
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ padding: 2 }}>
            <Typography variant="h6" gutterBottom>
              Monthly Sales Overview
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="sales" stroke="#1976d2" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Top Products Bar Chart */}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ padding: 2 }}>
            <Typography variant="h6" gutterBottom>
              Top Selling Products
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProducts}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sold" fill="#2e7d32" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Summary */}
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ padding: 2 }}>
            <Typography variant="h6">Summary</Typography>
            <Divider sx={{ mb: 2 }} />

            <Typography variant="body1">
              ✔ Best Sales Month: <b>June (₵7000)</b>  
            </Typography>

            <Typography variant="body1">
              ✔ Best-Selling Product: <b>Pure Water (450 units)</b>  
            </Typography>

            <Typography variant="body1">
              ✔ Average Monthly Sales: <b>₵4900</b>
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
