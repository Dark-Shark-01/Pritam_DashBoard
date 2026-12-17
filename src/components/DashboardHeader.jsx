import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { RefreshCw } from "lucide-react";
import ExportButton from "./ExportButton";
import { format } from "date-fns";

export default function DashboardHeader({ orders, onRefresh, periodLabel }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 3,
      }}
    >
      <Box>
        <Typography variant="h5" fontWeight={700} sx={{ letterSpacing: "-0.02em" }}>
          Business Overview
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          Monitor your business performance and order activity.
          {periodLabel && (
            <Typography component="span" variant="body2" color="text.secondary">
              {" "}
              · Reporting period: {periodLabel}
            </Typography>
          )}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={<RefreshCw size={16} />}
          onClick={onRefresh}
        >
          Refresh
        </Button>
        <ExportButton orders={orders} />
      </Box>
    </Box>
  );
}
