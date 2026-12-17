import React, { useState } from "react";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { Download } from "lucide-react";
import { exportOrdersToCSV } from "../utils/exportCSV";
import { format } from "date-fns";

export default function ExportButton({ orders }) {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(true);

  const handleExport = () => {
    const filename = `nexora-orders-${format(new Date(), "yyyy-MM-dd")}.csv`;
    const result = exportOrdersToCSV(orders, filename);
    setSuccess(result);
    setOpen(true);
  };

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<Download size={18} />}
        onClick={handleExport}
        size="small"
      >
        Export Report
      </Button>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setOpen(false)}
          severity={success ? "success" : "warning"}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {success
            ? "Report exported successfully!"
            : "No orders to export."}
        </Alert>
      </Snackbar>
    </>
  );
}
