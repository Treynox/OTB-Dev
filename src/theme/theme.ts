"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    background: {
      default: "#f7f7fb",
      paper: "#ffffff"
    },
    primary: {
      main: "#f1a501"
    },
    secondary: {
      main: "#df6951"
    },
    text: {
      primary: "#181e4b",
      secondary: "#5e6282"
    }
  },
  typography: {
    fontFamily: "var(--font-body), system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    h4: {
      fontWeight: 700,
      lineHeight: 1.2
    },
    h1: {
      fontWeight: 800,
      lineHeight: 1.06,
      fontFamily: "var(--font-display), Georgia, serif",
      letterSpacing: "-0.03em"
    },
    body1: {
      lineHeight: 1.9
    },
    button: {
      fontWeight: 700,
      textTransform: "none"
    }
  },
  shape: {
    borderRadius: 12
  }
});
