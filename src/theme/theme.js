import { createTheme } from "@mui/material/styles";

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: {
            main: "#3563E9",
            light: "#60A5FA",
            dark: "#1E40AF",
            contrastText: "#FFFFFF",
          },
          secondary: {
            main: "#8B5CF6",
          },
          success: {
            main: "#16A34A",
          },
          warning: {
            main: "#F59E0B",
          },
          error: {
            main: "#EF4444",
          },
          background: {
            default: "#F4F6FA",
            paper: "#FFFFFF",
          },
          text: {
            primary: "#172033",
            secondary: "#718096",
          },
          divider: "#E5EAF1",
        }
      : {
          primary: {
            main: "#60A5FA",
            light: "#93C5FD",
            dark: "#3563E9",
            contrastText: "#0B1220",
          },
          secondary: {
            main: "#A78BFA",
          },
          success: {
            main: "#22C55E",
          },
          warning: {
            main: "#FBBF24",
          },
          error: {
            main: "#F87171",
          },
          background: {
            default: "#0B1220",
            paper: "#111C2E",
          },
          text: {
            primary: "#F1F5F9",
            secondary: "#94A3B8",
          },
          divider: "#263449",
        }),
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 500 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow:
            mode === "light"
              ? "0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)"
              : "0 1px 3px rgba(0, 0, 0, 0.3)",
          border: `1px solid ${mode === "light" ? "#E5EAF1" : "#263449"}`,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 600,
          fontSize: "0.8125rem",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
  },
});

export const createAppTheme = (mode) => createTheme(getDesignTokens(mode));
