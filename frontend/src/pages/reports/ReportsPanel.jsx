import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { triggerFileDownloadStream } from "../../features/reports/reportSlice";
import Layout from "../../components/layout/Layout";
import { Paper, Box, Typography, Grid, Card, CardContent, Button, MenuItem, TextField, CircularProgress, Alert } from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import TableChartIcon from "@mui/icons-material/TableChart";
import AssessmentIcon from "@mui/icons-material/Assessment";

const ReportsPanel = () => {
  const dispatch = useDispatch();
  const { compiling, error } = useSelector((state) => state.reports);
  const [reportInterval, setReportInterval] = useState("Daily");

  const executeExportSequence = (format) => {
    dispatch(triggerFileDownloadStream({ type: reportInterval, format }));
  };

  return (
    <Layout>
      <Box mb={4}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: "bold" }}>
          Plant Diagnostic Ledger & Analytics Compilation Node
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Compile telemetry metrics snapshots across structural locomotive assembly fields into verified print documents.
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: "100%" }} elevation={3}>
            <Typography variant="h6" color="primary" sx={{ fontWeight: "bold", mb: 2 }}>
              1. Select Report Range
            </Typography>
            <TextField
              fullWidth
              select
              label="Aggregation Time Frame Interval"
              value={reportInterval}
              onChange={(e) => setReportInterval(e.target.value)}
              disabled={compiling}
            >
              <MenuItem value="Daily">Daily Operational Metric Logs</MenuItem>
              <MenuItem value="Weekly">Weekly Shop Floor Diagnostics</MenuItem>
              <MenuItem value="Monthly">Monthly Plant Ledger Manifest</MenuItem>
            </TextField>
            <Box mt={3} display="flex" justifyContent="center">
              <AssessmentIcon sx={{ fontSize: 100, color: "primary.main", opacity: 0.1 }} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: "100%" }} elevation={3}>
            <Typography variant="h6" color="primary" sx={{ fontWeight: "bold", mb: 3 }}>
              2. Choose Export Compilation Format Type
            </Typography>

            {compiling && (
              <Box display="flex" alignItems="center" gap={2} mb={3} p={2} sx={{ backgroundColor: "#F4F6F9", borderRadius: 1 }}>
                <CircularProgress size={24} />
                <Typography variant="body2" color="primary" sx={{ fontWeight: "bold" }}>
                  Assembling database matrices and compiling binary files...
                </Typography>
              </Box>
            )}

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Card sx={{ borderTop: "4px solid #D32F2F", boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }} gutterBottom>
                      PDF Performance Digest
                    </Typography>
                    <Typography variant="body2" color="textSecondary" mb={3}>
                      Compiles a crisp print-ready ledger with official header blocks, KPI matrix nodes, and open fault tables.
                    </Typography>
                    <Button
                      fullWidth
                      variant="contained"
                      color="error"
                      disabled={compiling}
                      startIcon={<PictureAsPdfIcon />}
                      onClick={() => executeExportSequence("PDF")}
                    >
                      Export PDF Binary
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Card sx={{ borderTop: "4px solid #2E7D32", boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }} gutterBottom>
                      Structured Excel Sheet
                    </Typography>
                    <Typography variant="body2" color="textSecondary" mb={3}>
                      Generates fully formatted spreadsheets complete with column dimension scaling and logical calculation fields.
                    </Typography>
                    <Button
                      fullWidth
                      variant="contained"
                      color="success"
                      disabled={compiling}
                      startIcon={<TableChartIcon />}
                      onClick={() => executeExportSequence("EXCEL")}
                    >
                      Export Excel Book
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Layout>
  );
};

export default ReportsPanel;