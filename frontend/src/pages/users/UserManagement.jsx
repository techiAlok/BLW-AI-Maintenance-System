import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEngineersList, addEngineerProfile, modifyEngineerProfile, deleteEngineer } from "../../features/users/userMgmtSlice";
import Layout from "../../components/layout/Layout";
import EngineerFormModal from "./EngineerFormModal";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Box, Typography, IconButton, Chip } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

const UserManagement = () => {
  const dispatch = useDispatch();
  const { engineers, loading } = useSelector((state) => state.userMgmt);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEngineer, setSelectedEngineer] = useState(null);

  useEffect(() => {
    dispatch(fetchEngineersList());
  }, [dispatch]);

  const handleOpenCreate = () => {
    setSelectedEngineer(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (engineer) => {
    setSelectedEngineer(engineer);
    setModalOpen(true);
  };

  const handleModalSubmit = async (formData) => {

  if (selectedEngineer) {

    await dispatch(
      modifyEngineerProfile({
        id: selectedEngineer._id,
        userData: formData,
      })
    );

  } else {

    await dispatch(addEngineerProfile(formData));

  }

  dispatch(fetchEngineersList());

  setModalOpen(false);

};

  const handleDeleteProfile = (id) => {
    if (window.confirm("Confirm permanent removal of this operational engineer asset registration code?")) {
      dispatch(deleteEngineer(id));
    }
  };

  return (
    <Layout>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold" }} color="primary">Personnel Matrix Workspace</Typography>
          <Typography variant="body2" color="textSecondary">Manage system security clearances and workshop department deployments.</Typography>
        </Box>
        <Button variant="contained" color="secondary" startIcon={<PersonAddIcon />} onClick={handleOpenCreate}>
          Provision Engineer Account
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ backgroundColor: "primary.main" }}>
            <TableRow>
              <TableCell align="right" sx={{ color: "#FFF", fontWeight: "bold" }}>Staff Name</TableCell>
              <TableCell align="right" sx={{ color: "#FFF", fontWeight: "bold" }}>Railnet Email Address</TableCell>
              <TableCell align="right" sx={{ color: "#FFF", fontWeight: "bold" }}>Assigned Shop Division</TableCell>
              <TableCell align="right" sx={{ color: "#FFF", fontWeight: "bold" }}>Clearance Level</TableCell>
              <TableCell align="right" sx={{ color: "#FFF", fontWeight: "bold", align: "right" }}>Management Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {engineers.filter(Boolean).map((eng) => (
              <TableRow key={eng._id} hover>
                <TableCell sx={{ fontWeight: "bold" }}>{eng.name}</TableCell>
                <TableCell>{eng.email}</TableCell>
                <TableCell>{eng.department}</TableCell>
                <TableCell><Chip label={eng.role?.toUpperCase()} size="small" color="primary" /></TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleOpenEdit(eng)}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => handleDeleteProfile(eng._id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            {engineers.length === 0 && !loading && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 3, color: "text.secondary" }}>
                  No operational engineer profiles map to system records.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <EngineerFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleModalSubmit} selectedEngineer={selectedEngineer} />
    </Layout>
  );
};

export default UserManagement;