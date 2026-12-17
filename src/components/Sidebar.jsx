import React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import {
  LayoutDashboard,
  ShoppingCart,
  BarChart3,
  Users,
  Package,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const DRAWER_WIDTH = 260;
const COLLAPSED_WIDTH = 72;

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "customers", label: "Customers", icon: Users },
  { id: "products", label: "Products", icon: Package },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  open,
  onClose,
  collapsed,
  onToggleCollapse,
  activePage,
  onNavigate,
  mode,
  onThemeToggle,
  isMobile,
}) {
  const width = collapsed && !isMobile ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  const content = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        borderRight: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          px: collapsed && !isMobile ? 1.5 : 2.5,
          py: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed && !isMobile ? "center" : "space-between",
        }}
      >
        {(!collapsed || isMobile) && (
          <Box>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{
                letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #3563E9, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              NEXORA
            </Typography>
            <Typography variant="caption" color="text.secondary" fontWeight={500}>
              Order Intelligence
            </Typography>
          </Box>
        )}
        {!isMobile && (
          <IconButton size="small" onClick={onToggleCollapse}>
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </IconButton>
        )}
      </Box>

      <Divider />

      {/* Nav */}
      <List sx={{ flex: 1, px: 1.5, py: 2 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <Tooltip
              key={item.id}
              title={collapsed && !isMobile ? item.label : ""}
              placement="right"
            >
              <ListItemButton
                selected={active}
                onClick={() => {
                  onNavigate(item.id);
                  if (isMobile) onClose();
                }}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  minHeight: 44,
                  justifyContent: collapsed && !isMobile ? "center" : "flex-start",
                  "&.Mui-selected": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    "&:hover": { bgcolor: "primary.dark" },
                    "& .MuiListItemIcon-root": { color: "inherit" },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: collapsed && !isMobile ? 0 : 40,
                    color: active ? "inherit" : "text.secondary",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={20} strokeWidth={active ? 2.2 : 1.8} />
                </ListItemIcon>
                {(!collapsed || isMobile) && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: 14,
                      fontWeight: active ? 600 : 500,
                    }}
                  />
                )}
              </ListItemButton>
            </Tooltip>
          );
        })}
      </List>

      <Divider />

      {/* Bottom section */}
      <Box sx={{ p: 2 }}>
        {(!collapsed || isMobile) && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 1.5,
              px: 0.5,
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: "primary.main",
                fontSize: 14,
              }}
            >
              AD
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" fontWeight={600} noWrap>
                Admin User
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Administrator
              </Typography>
            </Box>
            <ThemeToggle mode={mode} onToggle={onThemeToggle} />
          </Box>
        )}

        {collapsed && !isMobile && (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
            <ThemeToggle mode={mode} onToggle={onThemeToggle} />
            <Tooltip title="Logout" placement="right">
              <IconButton size="small">
                <LogOut size={18} />
              </IconButton>
            </Tooltip>
          </Box>
        )}

        {(!collapsed || isMobile) && (
          <ListItemButton
            sx={{ borderRadius: 2, color: "text.secondary" }}
            onClick={() => {}}
          >
            <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
              <LogOut size={18} />
            </ListItemIcon>
            <ListItemText
              primary="Logout"
              primaryTypographyProps={{ fontSize: 14 }}
            />
          </ListItemButton>
        )}
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxSizing: "border-box" },
        }}
      >
        {content}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width,
          boxSizing: "border-box",
          transition: "width 0.2s ease",
          overflowX: "hidden",
        },
      }}
      open
    >
      {content}
    </Drawer>
  );
}

export { DRAWER_WIDTH, COLLAPSED_WIDTH };
