import React, { useState, useMemo, useCallback } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { orders as allOrders } from "../data/orders";
import { filterOrders } from "../utils/filters";
import RecentOrdersTable from "../components/RecentOrdersTable";
import FilterPanel from "../components/FilterPanel";
import OrderDetailsDialog from "../components/OrderDetailsDialog";
import ExportButton from "../components/ExportButton";

const defaultFilters = {
  startDate: new Date("2026-11-01"),
  endDate: new Date("2026-12-16"),
  category: "All",
  status: "All",
  search: "",
};

export default function Orders() {
  const [filters, setFilters] = useState(defaultFilters);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const filteredOrders = useMemo(
    () => filterOrders(allOrders, filters),
    [filters]
  );

  const handleViewOrder = useCallback((order) => {
    setSelectedOrder(order);
    setDialogOpen(true);
  }, []);

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Orders
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage and track all customer orders.
          </Typography>
        </Box>
        <ExportButton orders={filteredOrders} />
      </Box>

      <FilterPanel
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(defaultFilters)}
      />

      <RecentOrdersTable
        orders={filteredOrders}
        onViewOrder={handleViewOrder}
      />

      <OrderDetailsDialog
        open={dialogOpen}
        order={selectedOrder}
        onClose={() => setDialogOpen(false)}
      />
    </Box>
  );
}
