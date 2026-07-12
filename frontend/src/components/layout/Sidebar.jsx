import React from "react";
import { Drawer, Toolbar, Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Button } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../features/auth/authSlice";
import PeopleIcon from "@mui/icons-material/People";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import AssessmentIcon from "@mui/icons-material/Assessment";
import LogoutIcon from "@mui/icons-material/Logout";

const drawerWidth = 240;

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const menuItems = [
    { text: "Dashboard Panel", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Maintenance Tickets", icon: <ConfirmationNumberIcon />, path: "/tickets" },
    { text: "Reports", icon: <AssessmentIcon />, path: "/reports" },
    { text: "Personnel Matrix", icon: <PeopleIcon />, path: "/users", role: "admin" }
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box", backgroundColor: "#051122", color: "#FFF" }
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto", display: "flex", flexDirection: "column", height: "100%" }}>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                selected={location.pathname.startsWith(item.path)}
                sx={{
                  "&.Mui-selected": { backgroundColor: "secondary.main", color: "primary.main", "& .MuiListItemIcon-root": { color: "primary.main" } },
                  "&:hover": { backgroundColor: "primary.light" }
                }}
              >
                <ListItemIcon sx={{ color: "#FFF" }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box sx={{ mt: "auto", p: 2 }}>
          <Divider sx={{ backgroundColor: "rgba(255,255,255,0.1)", mb: 2 }} />
          <Button fullWidth variant="contained" color="error" startIcon={<LogoutIcon />} onClick={() => dispatch(logoutUser())}>
            Terminal Signout
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;