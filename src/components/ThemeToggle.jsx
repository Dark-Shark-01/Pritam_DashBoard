import React from "react";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ mode, onToggle }) {
  return (
    <Tooltip title={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}>
      <IconButton onClick={onToggle} size="small" sx={{ color: "text.secondary" }}>
        {mode === "light" ? <Moon size={20} /> : <Sun size={20} />}
      </IconButton>
    </Tooltip>
  );
}
