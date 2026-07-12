import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMetrics } from "../features/tickets/ticketSlice";
import Layout from "../components/layout/Layout";
import { Grid, Paper, Box, Typography, Card, CardContent } from "@mui/material";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { metrics } = useSelector((state) => state.tickets);
  const totals = metrics.totals || {};

  useEffect(() => {
    dispatch(fetchMetrics());
  }, [dispatch]);

  const kpis = [
    { title: "Total Systems Tickets", count: totals.total || 0, icon: <AssignmentIcon fontSize="large" />, color: "#0C2340" },
    { title: "Active Open State", count: totals.open || 0, icon: <ErrorOutlineIcon fontSize="large" />, color: "#D32F2F" },
    { title: "High Alert Priority", count: totals.highPriority || 0, icon: <ErrorOutlineIcon fontSize="large" />, color: "#FFB81C" },
    { title: "Resolved Asset Loops", count: (totals.resolved || 0) + (totals.closed || 0), icon: <CheckCircleOutlineIcon fontSize="large" />, color: "#2E7D32" }
  ];

  return (
    <Layout>
      <Box mb={4}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: "bold" }}>
          Control Operations Center Metrics
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Real-time diagnostics log aggregates from shop-floor machine processing units.
        </Typography>
      </Box>

      <Grid container spacing={3} mb={4}>
        {kpis.map((kpi, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Card sx={{ borderLeft: `6px solid ${kpi.color}`, boxShadow: 2 }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography color="textSecondary" variant="subtitle2" gutterBottom>{kpi.title}</Typography>
                    <Typography variant="h3" sx={{ fontWeight: "bold", color: "primary.main" }}>{kpi.count}</Typography>
                  </Box>
                  <Box sx={{ color: kpi.color }}>{kpi.icon}</Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, minHeight: 300, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: "bold" }}>Ticket Distribution Matrix</Typography>
            <Typography variant="body2" color="textSecondary">[ Chart Graphic Interface Component Container - Bound to Mongoose Aggregation State Data ]</Typography>
            <Box mt={2} px={2} py={1} sx={{ backgroundColor: "#F4F6F9", borderRadius: 1 }}>
              <pre>{JSON.stringify(metrics.distribution, null, 2)}</pre>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, minHeight: 300, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: "bold" }}>Monthly System Trends</Typography>
            <Typography variant="body2" color="textSecondary">[ Timeline Trend Engine Line Graph Node Vector Placeholder ]</Typography>
            <Box mt={2} px={2} py={1} sx={{ backgroundColor: "#F4F6F9", borderRadius: 1 }}>
              <pre>{JSON.stringify(metrics.timeline, null, 2)}</pre>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Layout>
  );
};

export default Dashboard;