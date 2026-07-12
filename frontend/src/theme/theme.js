import { createTheme } from "@mui/material/styles";

// Custom theme grounded in the Indian Railways/BLW Domain
export const theme = createTheme({
  palette: {
    primary: {
      main: "#0C2340", // Signal Cabin Deep Navy
      dark: "#051122",
      light: "#1A365D"
    },
    secondary: {
      main: "#FFB81C", // Signal Warning Amber
      dark: "#D99B00",
      light: "#FFC845"
    },
    background: {
      default: "#F4F6F9",
      paper: "#FFFFFF"
    },
    error: {
      main: "#D32F2F"
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 700,
      letterSpacing: "0.5px"
    },
    button: {
      textTransform: "none",
      fontWeight: 600
    }
  },
  shape: {
    borderRadius: 8
  }
});