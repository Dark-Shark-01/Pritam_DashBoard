import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import { FileText, Download } from "lucide-react";
import { orders } from "../data/orders";
import { exportOrdersToCSV } from "../utils/exportCSV";
import { format } from "date-fns";

export default function Reports() {
  const handleExport = () => {
    exportOrdersToCSV(
      orders,
      `nexora-full-report-${format(new Date(), "yyyy-MM-dd")}.csv`
    );
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={0.5}>
        Reports
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Generate and download business reports.
      </Typography>

      <Card sx={{ maxWidth: 480 }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FileText size={24} />
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight={600}>
                Full Orders Report
              </Typography>
              <Typography variant="caption" color="text.secondary">
                All {orders.length} orders with complete details
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            startIcon={<Download size={18} />}
            onClick={handleExport}
            fullWidth
          >
            Download CSV
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
