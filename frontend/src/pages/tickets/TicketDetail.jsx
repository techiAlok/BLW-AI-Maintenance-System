import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";
import Layout from "../../components/layout/Layout";
import {
  Paper,
  Box,
  Typography,
  Chip,
  Button,
  Divider,
  Grid,
  Card,
  CardContent,
  CircularProgress
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import EngineeringIcon from "@mui/icons-material/Engineering";

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
  console.log("Loading ticket:", id);

  axiosInstance
    .get(`/tickets/${id}`)
    .then((res) => {
      console.log("Response:", res.data);
      setTicket(res.data.data);
    })
    .catch((err) => {
      console.log("Ticket error:", err.response?.data || err);
    });
}, [id]);

  if (!ticket) {
  return (
    <Layout>
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    </Layout>
  );
}

  return (
    <Layout>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/tickets")} sx={{ mb: 3 }}>Return To Fleet Manifest</Button>
      
      <Box mb={4} display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" color="primary" sx={{ fontWeight: "bold" }}>{ticket.ticketId}</Typography>
          <Typography variant="subtitle2" color="textSecondary">System Component Fault Diagnostic Dashboard Summary</Typography>
        </Box>
        <Box display="flex" gap={1.5}>
          <Chip label={`AI Category: ${ticket.category}`} color="primary" variant="contained" sx={{ fontWeight: "bold" }} />
          <Chip label={`Priority: ${ticket.priority}`} color={ticket.priority === "High" ? "error" : "warning"} sx={{ fontWeight: "bold" }} />
          <Chip label={`Status: ${ticket.status}`} variant="outlined" sx={{ fontWeight: "bold" }} />
        </Box>
      </Box>

      <Grid container spacing={4}>
        {/* Left Side: Physical Shop Floor Registry Asset Inbound Data */}
        <Grid item xs={12} lg={6}>
          <Paper sx={{ p: 4, height: "100%", borderRadius: 2 }} elevation={2}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <EngineeringIcon color="primary" />
              <Typography variant="h6" color="primary" sx={{ fontWeight: "bold" }}>Human Mechanical Log Specification</Typography>
            </Box>
            <Typography variant="h6" gutterBottom color="textPrimary" sx={{ fontSize: "1.1rem" }}>{ticket.title}</Typography>
            <Divider sx={{ my: 2 }} />

            <Grid container spacing={2} mb={3}>
              <Grid item xs={6}><Typography variant="subtitle2" color="textSecondary">Machine Asset Module</Typography><Typography variant="body2" sx={{ fontWeight: "bold" }}>{ticket.machineName}</Typography></Grid>
              <Grid item xs={6}><Typography variant="subtitle2" color="textSecondary">Hardware Identification Tag</Typography><Typography variant="body2" sx={{ fontWeight: "bold" }}>{ticket.machineId}</Typography></Grid>
              <Grid item xs={12} sx={{ mt: 1 }}><Typography variant="subtitle2" color="textSecondary">Shop Floor Plant Assignment</Typography><Typography variant="body2" sx={{ fontWeight: "bold" }}>{ticket.department}</Typography></Grid>
            </Grid>

            <Typography variant="subtitle2" color="textSecondary" gutterBottom>Engineer Telemetry Symptoms Observation Input</Typography>
            <Box sx={{ p: 2, backgroundColor: "#F8FAFC", borderRadius: 1, border: "1px solid #E2E8F0", minHeight: 120, mb: 3 }}>
              <Typography variant="body2" sx={{ whiteSpace: "pre-wrap", color: "text.primary", lineHeight: 1.6 }}>{ticket.description}</Typography>
            </Box>

            {ticket.images && ticket.images.length > 0 && (
              <Box>
                <Typography variant="subtitle2" color="textSecondary" mb={1}>Attached Failure Evidence Plots</Typography>
                <Box display="flex" gap={1.5} flexWrap="wrap">
                  {ticket.images.map((img, i) => (
                    <Box key={i} component="img" src={`http://localhost:5000/${img.path}`} alt="Evidence Graph Plot" sx={{ width: 100, height: 100, objectFit: "cover", borderRadius: 1, border: "1px solid #CBD5E1" }} />
                  ))}
                </Box>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Right Side: Gemini Pro Automated Diagnostics Computations Output */}
        <Grid item xs={12} lg={6}>
          <Card sx={{ height: "100%", background: "linear-gradient(135deg, #0C2340 0%, #051122 100%)", color: "#FFF", borderRadius: 2, boxShadow: 4 }}>
            <CardContent sx={{ p: 4 }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                <Box display="flex" alignItems="center" gap={1}>
                  <AutoAwesomeIcon sx={{ color: "secondary.main" }} />
                  <Typography variant="h6" sx={{ fontWeight: "bold", color: "secondary.main" }}>BLW AI Copilot System Engine</Typography>
                </Box>
                <Chip label="Realtime Gemini Matrix Verified" size="small" sx={{ backgroundColor: "rgba(255, 184, 28, 0.2)", color: "secondary.main", borderColor: "secondary.main", border: "1px solid" }} />
              </Box>

              <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.6)" }}>Automated Executive Summary</Typography>
              <Typography variant="body2" sx={{ mt: 0.5, mb: 3, lineHeight: 1.6, fontStyle: "italic", color: "rgba(255,255,255,0.95)" }}>
                {ticket.aiSummary || "Compiling system records..."}
              </Typography>

              <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.6)" }}>Computed Machine Core Failure Cause</Typography>
              <Box sx={{ p: 2, backgroundColor: "rgba(255,255,255,0.05)", borderRadius: 1, mt: 0.5, mb: 3, borderLeft: "4px solid #FFB81C" }}>
                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>{ticket.aiCauseAnalysis}</Typography>
              </Box>

              <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.6)" }}>Standard Operating Solution Roadmap</Typography>
              <Box sx={{ p: 2, backgroundColor: "rgba(255,255,255,0.05)", borderRadius: 1, mt: 0.5, borderLeft: "4px solid #2E7D32" }}>
                <Typography variant="body2" sx={{ lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{ticket.aiSolutions}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Layout>
  );
};

export default TicketDetail;