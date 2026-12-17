import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Avatar from "@mui/material/Avatar";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { Menu, Bell, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const pageTitles = {
  overview: "Overview",
  orders: "Orders",
  analytics: "Analytics",
  customers: "Customers",
  products: "Products",
  reports: "Reports",
  settings: "Settings",
};

export default function Navbar({
  activePage,
  onMenuClick,
  mode,
  onThemeToggle,
  isMobile,
}) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
        color: "text.primary",
      }}
    >
      <Toolbar sx={{ gap: 2, minHeight: { xs: 64, sm: 70 } }}>
        {isMobile && (
          <IconButton edge="start" onClick={onMenuClick}>
            <Menu size={22} />
          </IconButton>
        )}

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" fontWeight={700} noWrap>
            {pageTitles[activePage] || "Dashboard"}
          </Typography>
          <Breadcrumbs
            separator="›"
            sx={{ display: { xs: "none", sm: "flex" }, fontSize: 13 }}
          >
            <Link underline="hover" color="inherit" href="#">
              NEXORA
            </Link>
            <Typography color="text.primary" fontSize={13}>
              {pageTitles[activePage]}
            </Typography>
          </Breadcrumbs>
        </Box>

        <TextField
          size="small"
          placeholder="Search..."
          sx={{
            width: 220,
            display: { xs: "none", md: "block" },
            "& .MuiOutlinedInput-root": { borderRadius: 2 },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} />
              </InputAdornment>
            ),
          }}
        />

        <IconButton>
          <Badge badgeContent={3} color="error" variant="dot">
            <Bell size={20} />
          </Badge>
        </IconButton>

        {!isMobile && <ThemeToggle mode={mode} onToggle={onThemeToggle} />}

        <Avatar
          sx={{
            width: 36,
            height: 36,
            bgcolor: "primary.main",
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          AD
        </Avatar>
      </Toolbar>
    </AppBar>
  );
}
