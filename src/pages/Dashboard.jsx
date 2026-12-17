import React, { useState, useMemo, useCallback } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid2";
import {
  IndianRupee,
  ShoppingBag,
  Package,
  Users,
  Clock,
} from "lucide-react";
import { orders as allOrders } from "../data/orders";
import { filterOrders } from "../utils/filters";
import { calculateKPIs } from "../utils/calculations";
import KPIWidget from "../components/KPIWidget";
import RevenueSalesChart from "../components/RevenueSalesChart";
import OrderStatusChart from "../components/OrderStatusChart";
import RecentOrdersTable from "../components/RecentOrdersTable";
import FilterPanel from "../components/FilterPanel";
import OrderDetailsDialog from "../components/OrderDetailsDialog";
import DashboardHeader from "../components/DashboardHeader";
import { format } from "date-fns";

const defaultFilters = {
  startDate: new Date("2026-11-01"),
  endDate: new Date("2026-12-16"),
  category: "All",
  status: "All",
  search: "",
};

export default function Dashboard() {
  const [filters, setFilters] = useState(defaultFilters);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const filteredOrders = useMemo(() => {
    return filterOrders(allOrders, filters);
  }, [filters, refreshKey]);

  const kpis = useMemo(
    () => calculateKPIs(filteredOrders, allOrders),
    [filteredOrders]
  );

  const handleViewOrder = useCallback((order) => {
    setSelectedOrder(order);
    setDialogOpen(true);
  }, []);

  const handleReset = () => setFilters(defaultFilters);

  const periodLabel =
    filters.startDate && filters.endDate
      ? `${format(filters.startDate, "dd MMM")} – ${format(
          filters.endDate,
          "dd MMM yyyy"
        )}`
      : null;

  return (
    <Box>
      <DashboardHeader
        orders={filteredOrders}
        onRefresh={() => setRefreshKey((k) => k + 1)}
        periodLabel={periodLabel}
      />

      <FilterPanel
        filters={filters}
        onChange={setFilters}
        onReset={handleReset}
      />

      {/* KPI Row */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: true }}>
          <KPIWidget
            title="Revenue"
            value={kpis.revenue}
            change={kpis.revenueChange}
            icon={IndianRupee}
            isCurrency
            color="#3563E9"
            subtitle="Total revenue (excl. cancelled)"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: true }}>
          <KPIWidget
            title="Sales"
            value={kpis.sales}
            change={kpis.salesChange}
            icon={ShoppingBag}
            color="#16A34A"
            subtitle="Completed orders"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: true }}>
          <KPIWidget
            title="Orders"
            value={kpis.orders}
            change={kpis.ordersChange}
            icon={Package}
            color="#8B5CF6"
            subtitle="All statuses"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6, lg: true }}>
          <KPIWidget
            title="Customers"
            value={kpis.customers}
            change={kpis.customersChange}
            icon={Users}
            color="#F59E0B"
            subtitle="Unique customers"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6, lg: true }}>
          <KPIWidget
            title="Recent Orders"
            value={kpis.recentOrdersCount}
            icon={Clock}
            color="#EF4444"
            subtitle={
              kpis.latestOrder
                ? `Latest: ${kpis.latestOrder.id}`
                : "No recent orders"
            }
          />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <RevenueSalesChart filteredOrders={filteredOrders} />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <OrderStatusChart filteredOrders={filteredOrders} />
        </Grid>
      </Grid>

      {/* Table */}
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
