import { createTheme } from "@mui/material/styles";

 export const Theme = createTheme({
  typography: {
    fontFamily: "Arial, sans-serif",
  },
  palette: {
    background: {
      default: "#f4f6f8",
    },
    primary: {
      main: "#004e92",
    },
    error: {
      main: "crimson",
    },
    success: {
      main: "green",
    },
  },
});

export default Theme;
