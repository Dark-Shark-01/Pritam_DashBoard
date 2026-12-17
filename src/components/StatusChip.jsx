import React from "react";
import Chip from "@mui/material/Chip";

const statusStyles = {
  Completed: {
    bg: "rgba(22, 163, 74, 0.12)",
    color: "#16A34A",
    border: "1px solid rgba(22, 163, 74, 0.25)",
  },
  Processing: {
    bg: "rgba(59, 130, 246, 0.12)",
    color: "#3B82F6",
    border: "1px solid rgba(59, 130, 246, 0.25)",
  },
  Pending: {
    bg: "rgba(245, 158, 11, 0.12)",
    color: "#D97706",
    border: "1px solid rgba(245, 158, 11, 0.25)",
  },
  Cancelled: {
    bg: "rgba(239, 68, 68, 0.12)",
    color: "#EF4444",
    border: "1px solid rgba(239, 68, 68, 0.25)",
  },
};

export default function StatusChip({ status, size = "small" }) {
  const style = statusStyles[status] || statusStyles.Pending;

  return (
    <Chip
      label={status}
      size={size}
      sx={{
        backgroundColor: style.bg,
        color: style.color,
        border: style.border,
        fontWeight: 600,
        fontSize: "0.75rem",
        height: size === "small" ? 24 : 28,
      }}
    />
  );
}
