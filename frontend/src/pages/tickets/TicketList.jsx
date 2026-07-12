import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTicketsList } from "../../features/tickets/ticketSlice";
import Layout from "../../components/layout/Layout";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Box, Typography, Chip, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";

const TicketList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tickets } = useSelector((state) => state.tickets);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchTicketsList({ search }));
  }, [dispatch, search]);

  const getPriorityColor = (priority) => {
    if (priority === "High") return "error";
    if (priority === "Medium") return "warning";
    return "success";
  };

  return (
    <Layout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: "bold" }} color="primary">Locomotive Plant Systems Tickets</Typography>
          <Typography variant="body2" color="textSecondary">Active workshop diagnostics registries</Typography>
        </Box>
        <Button variant="contained" color="secondary" startIcon={<AddIcon />} onClick={() => navigate("/tickets/new")}>
          Raise Maintenance Request
        </Button>
      </Box>

      <Box mb={3}>
        <TextField fullWidth label="Filter via Ticket Serial Code, Machine Profile Identification tags..." variant="outlined" value={search} onChange={(e) => setSearch(e.target.value)} />
      </Box>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ backgroundColor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "#FFF", fontWeight: "bold" }}>Ticket ID</TableCell>
              <TableCell sx={{ color: "#FFF", fontWeight: "bold" }}>Title / Specification</TableCell>
              <TableCell sx={{ color: "#FFF", fontWeight: "bold" }}>Machine Unit</TableCell>
              <TableCell sx={{ color: "#FFF", fontWeight: "bold" }}>Department</TableCell>
              <TableCell sx={{ color: "#FFF", fontWeight: "bold" }}>Priority</TableCell>
              <TableCell sx={{ color: "#FFF", fontWeight: "bold" }}>Status</TableCell>
              <TableCell sx={{ color: "#FFF", fontWeight: "bold" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow key={ticket._id} hover>
                <TableCell sx={{ fontWeight: "bold" }}>{ticket.ticketId}</TableCell>
                <TableCell>{ticket.title}</TableCell>
                <TableCell>{ticket.machineName} ({ticket.machineId})</TableCell>
                <TableCell>{ticket.department}</TableCell>
                <TableCell><Chip size="small" label={ticket.priority} color={getPriorityColor(ticket.priority)} /></TableCell>
                <TableCell><Chip size="small" variant="outlined" label={ticket.status} /></TableCell>
                <TableCell>
                  <Button size="small" variant="outlined" onClick={() => navigate(`/tickets/${ticket._id}`)}>Analyze</Button>
                </TableCell>
              </TableRow>
            ))}
            {tickets.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 3, color: "text.secondary" }}>No production machine vulnerabilities catalogued inside system queries.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Layout>
  );
};

export default TicketList;