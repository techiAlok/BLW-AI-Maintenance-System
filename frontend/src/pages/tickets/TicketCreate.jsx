import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createNewTicket } from "../../features/tickets/ticketSlice";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import { Paper, Box, Typography, TextField, MenuItem, Button, Grid, CircularProgress, Backdrop } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

const TicketCreate = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "", machineName: "", machineId: "", department: "", priority: "", description: ""
  });
  const [files, setFiles] = useState([]);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setFiles(e.target.files);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsAiProcessing(true); // Toggle background processing overlay loop
    
    const data = new FormData();
    Object.keys(form).forEach((key) => {
      if(form[key]) data.append(key, form[key]);
    });
    
    for (let i = 0; i < files.length; i++) {
      data.append("attachments", files[i]);
    }
    
    dispatch(createNewTicket(data))
      .unwrap()
      .then(() => {
        setIsAiProcessing(false);
        navigate("/tickets");
      })
      .catch(() => setIsAiProcessing(false));
  };

  return (
    <Layout>
      <Backdrop sx={{ color: "secondary.main", zIndex: (theme) => theme.zIndex.drawer + 5, flexDirection: "column", gap: 2, backgroundColor: "rgba(12, 35, 64, 0.9)" }} open={isAiProcessing}>
        <CircularProgress color="inherit" />
        <Box display="flex" alignItems="center" gap={1}>
          <AutoAwesomeIcon />
          <Typography variant="h6" sx={{ color: "#FFF", fontWeight: "bold" }}>BLW AI Engine Analyzing Fault Logic & Computing Remedies...</Typography>
        </Box>
      </Backdrop>

      <Paper sx={{ p: 4, maxWidth: 800, margin: "auto" }} elevation={3}>
        <Box display="flex" alignItems="center" gap={1} mb={2}>
          <AutoAwesomeIcon color="secondary" />
          <Typography variant="h5" color="primary" sx={{ fontWeight: "bold" }}>Log Live Plant Systems Diagnostics</Typography>
        </Box>
        <Typography variant="body2" color="textSecondary" mb={3}>
          Note: Leave the "Priority" or "Category" options flexible if you wish the integrated Gemini Core models to calculate structural critical priority classifications automatically.
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}><TextField required fullWidth label="Defect Title/Component Tag Specification" name="title" value={form.title} onChange={handleChange} /></Grid>
            <Grid item xs={12} sm={6}><TextField required fullWidth label="Locomotive Assembly/Machine Name" name="machineName" value={form.machineName} onChange={handleChange} /></Grid>
            <Grid item xs={12} sm={6}><TextField required fullWidth label="Machine Hardware Serial Code" name="machineId" value={form.machineId} onChange={handleChange} /></Grid>
            <Grid item xs={12} sm={6}>
              <TextField required fullWidth select label="Shop Floor Line Assignment Department" name="department" value={form.department} onChange={handleChange}>
                {["Heavy Engine Block Assembly", "Traction Motor Wound Shop", "Light Machine Structural Forge", "Electronic Control Testing Cabins"].map((dept) => (
                  <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Manual Override Priority Option (Optional)" name="priority" value={form.priority} onChange={handleChange}>
                <MenuItem value=""><em>Let AI Assess Urgency Matrix</em></MenuItem>
                {["Low", "Medium", "High"].map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12}><TextField required fullWidth multiline rows={5} label="Granular Technical Failure Symptoms Log (Analyzed by AI)" name="description" value={form.description} onChange={handleChange} placeholder="Detail thermal signatures, valve anomalies, electrical circuit breaker trips, or mechanical tracking misalignments..." /></Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" mb={1} color="textSecondary">Upload Failure Asset Structural Evidence Plots (Max 5 Images)</Typography>
              <input type="file" multiple accept="image/*" onChange={handleFileChange} />
            </Grid>
            <Grid item xs={12} display="flex" gap={2} mt={2}>
              <Button type="submit" variant="contained" color="primary" size="large">Commit Dispatch Blueprint</Button>
              <Button variant="outlined" color="primary" onClick={() => navigate("/tickets")}>Cancel Protocol</Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Layout>
  );
};

export default TicketCreate;