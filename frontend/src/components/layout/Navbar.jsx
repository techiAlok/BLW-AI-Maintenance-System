import React from "react";
import { AppBar, Toolbar, Typography, Box, Chip } from "@mui/material";
import { useSelector } from "react-redux";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: "primary.main" }}>
      <Toolbar>
        <PrecisionManufacturingIcon sx={{ mr: 2, color: "secondary.main" }} />
        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          BLW Locomotive Systems Monitoring Portal
        </Typography>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            {user?.name}
          </Typography>
          <Chip label={user?.role?.toUpperCase()} color="secondary" size="small" sx={{ fontWeight: "bold" }} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;