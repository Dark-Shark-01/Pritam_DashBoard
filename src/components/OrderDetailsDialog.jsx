import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid2";
import Avatar from "@mui/material/Avatar";
import StatusChip from "./StatusChip";
import { formatCurrency } from "../utils/formatCurrency";
import { format, parseISO } from "date-fns";

function InfoRow({ label, value }) {
  return (
    <Box sx={{ mb: 1.5 }}>
      <Typography variant="caption" color="text.secondary" display="block">
        {label}
      </Typography>
      <Typography variant="body2" fontWeight={500}>
        {value}
      </Typography>
    </Box>
  );
}

export default function OrderDetailsDialog({ open, order, onClose }) {
  if (!order) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6" fontWeight={700}>
            Order Details
          </Typography>
          <StatusChip status={order.status} size="medium" />
        </Box>
        <Typography variant="body2" color="primary" fontWeight={600}>
          {order.id}
        </Typography>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ pt: 2.5 }}>
        {/* Customer */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              bgcolor: "primary.main",
              fontSize: 16,
            }}
          >
            {order.customerName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" fontWeight={600}>
              {order.customerName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {order.customerEmail}
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <InfoRow label="Product" value={order.productName} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <InfoRow label="Category" value={order.category} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <InfoRow
              label="Order Date"
              value={format(parseISO(order.orderDate), "dd MMMM yyyy")}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <InfoRow label="Quantity" value={order.quantity} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <InfoRow label="Amount" value={formatCurrency(order.amount)} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <InfoRow label="Payment Method" value={order.paymentMethod} />
          </Grid>
        </Grid>

        {/* Simple timeline */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} mb={1.5}>
            Order Timeline
          </Typography>
          <Box sx={{ pl: 1.5, borderLeft: "2px solid", borderColor: "divider" }}>
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="caption" color="text.secondary">
                Order Placed
              </Typography>
              <Typography variant="body2">
                {format(parseISO(order.orderDate), "dd MMM yyyy")}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Current Status
              </Typography>
              <Typography variant="body2">{order.status}</Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
