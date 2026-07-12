import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Box, MenuItem } from "@mui/material";

const EngineerFormModal = ({ open, onClose, onSubmit, selectedEngineer }) => {
  const [form, setForm] = useState({ name: "", email: "", department: "", password: "" });

  useEffect(() => {
    if (selectedEngineer) {
      setForm({
        name: selectedEngineer.name || "",
        email: selectedEngineer.email || "",
        department: selectedEngineer.department || "",
        password: "" // Keep blank on modifications unless reset is requested
      });
    } else {
      setForm({ name: "", email: "", department: "", password: "" });
    }
  }, [selectedEngineer, open]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontWeight: "bold", color: "primary.main" }}>
        {selectedEngineer ? "Modify Staff Parameters" : "Register Plant Operations Engineer"}
      </DialogTitle>
      <Box component="form" onSubmit={handleFormSubmit}>
        <DialogContent dividers>
          <TextField margin="normal" required fullWidth label="Full Personnel Name" name="name" value={form.name} onChange={handleChange} />
          <TextField margin="normal" required fullWidth type="email" label="Railnet Official Email ID" name="email" value={form.email} onChange={handleChange} />
          <TextField margin="normal" required fullWidth select label="Shop Floor Line Allocation" name="department" value={form.department} onChange={handleChange}>
            {["Heavy Engine Block Assembly", "Traction Motor Wound Shop", "Light Machine Structural Forge", "Electronic Control Testing Cabins"].map((dept) => (
              <MenuItem key={dept} value={dept}>{dept}</MenuItem>
            ))}
          </TextField>
          <TextField
            margin="normal"
            required={!selectedEngineer}
            fullWidth
            type="password"
            label={selectedEngineer ? "Reset Password / Security Code (Optional)" : "Security Code / Access Password"}
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={onClose} variant="outlined">Cancel</Button>
          <Button type="submit" variant="contained" color="secondary">Save Profile Record</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default EngineerFormModal;