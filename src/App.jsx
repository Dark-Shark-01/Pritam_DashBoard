import React, { useState, useMemo, useEffect } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import { createAppTheme } from "./theme/theme";
import Sidebar, { DRAWER_WIDTH, COLLAPSED_WIDTH } from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Analytics from "./pages/Analytics";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

export default function App() {
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem("nexora-theme");
    return saved || (prefersDark ? "dark" : "light");
  });
  const [activePage, setActivePage] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const isMobile = useMediaQuery("(max-width:900px)");
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  useEffect(() => {
    localStorage.setItem("nexora-theme", mode);
  }, [mode]);

  const handleThemeToggle = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const sidebarWidth = collapsed && !isMobile ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  const renderPage = () => {
    switch (activePage) {
      case "overview":
        return <Dashboard />;
      case "orders":
        return <Orders />;
      case "analytics":
        return <Analytics />;
      case "customers":
        return <Customers />;
      case "products":
        return <Products />;
      case "reports":
        return <Reports />;
      case "settings":
        return (
          <Settings mode={mode} onThemeToggle={handleThemeToggle} />
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
          activePage={activePage}
          onNavigate={setActivePage}
          mode={mode}
          onThemeToggle={handleThemeToggle}
          isMobile={isMobile}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: { md: `calc(100% - ${sidebarWidth}px)` },
            transition: "width 0.2s ease",
            bgcolor: "background.default",
            minHeight: "100vh",
          }}
        >
          <Navbar
            activePage={activePage}
            onMenuClick={() => setMobileOpen(true)}
            mode={mode}
            onThemeToggle={handleThemeToggle}
            isMobile={isMobile}
          />

          <Box sx={{ p: { xs: 2, sm: 3 } }}>{renderPage()}</Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
