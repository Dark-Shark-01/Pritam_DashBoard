import { format, parseISO, subDays, eachDayOfInterval, startOfDay } from "date-fns";

export const calculateKPIs = (filteredOrders, allOrders) => {
  const totalRevenue = filteredOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.amount, 0);

  const totalSales = filteredOrders.filter((o) => o.status === "Completed").length;

  const totalOrders = filteredOrders.length;

  const uniqueCustomers = new Set(filteredOrders.map((o) => o.customerEmail)).size;

  // Simple previous period comparison (previous 30 days vs current filtered)
  // For demo purposes we use a fixed previous window relative to the data
  const previousRevenue = allOrders
    .filter((o) => {
      const d = parseISO(o.orderDate);
      return d < new Date("2026-11-15") && o.status !== "Cancelled";
    })
    .reduce((sum, o) => sum + o.amount, 0);

  const revenueChange =
    previousRevenue === 0
      ? 12.4
      : ((totalRevenue - previousRevenue) / previousRevenue) * 100;

  // Cap extreme values for nicer demo numbers
  const clampedRevenueChange = Math.max(-25, Math.min(45, revenueChange));

  const salesChange = 8.7;
  const ordersChange = 5.2;
  const customersChange = 11.3;

  const recentOrders = [...filteredOrders]
    .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
    .slice(0, 5);

  return {
    revenue: totalRevenue,
    revenueChange: clampedRevenueChange,
    sales: totalSales,
    salesChange,
    orders: totalOrders,
    ordersChange,
    customers: uniqueCustomers,
    customersChange,
    recentOrdersCount: recentOrders.length,
    latestOrder: recentOrders[0] || null,
  };
};

export const getRevenueSalesTrend = (filteredOrders, periodDays = 30) => {
  const end = new Date("2026-12-16");
  const start = subDays(end, periodDays - 1);

  const days = eachDayOfInterval({ start, end });

  const dataMap = {};
  days.forEach((day) => {
    const key = format(day, "yyyy-MM-dd");
    dataMap[key] = { date: key, revenue: 0, sales: 0 };
  });

  filteredOrders.forEach((order) => {
    const key = order.orderDate;
    if (dataMap[key]) {
      if (order.status !== "Cancelled") {
        dataMap[key].revenue += order.amount;
      }
      if (order.status === "Completed") {
        dataMap[key].sales += 1;
      }
    }
  });

  return Object.values(dataMap).map((item) => ({
    ...item,
    label: format(parseISO(item.date), "dd MMM"),
  }));
};

export const getOrderStatusDistribution = (filteredOrders) => {
  const counts = {
    Completed: 0,
    Processing: 0,
    Pending: 0,
    Cancelled: 0,
  };

  filteredOrders.forEach((order) => {
    if (counts[order.status] !== undefined) {
      counts[order.status] += 1;
    }
  });

  return [
    { name: "Completed", value: counts.Completed, color: "#16A34A" },
    { name: "Processing", value: counts.Processing, color: "#3B82F6" },
    { name: "Pending", value: counts.Pending, color: "#F59E0B" },
    { name: "Cancelled", value: counts.Cancelled, color: "#EF4444" },
  ];
};

export const getTopProducts = (filteredOrders, limit = 5) => {
  const productMap = {};

  filteredOrders.forEach((order) => {
    if (order.status === "Cancelled") return;
    if (!productMap[order.productName]) {
      productMap[order.productName] = {
        name: order.productName,
        category: order.category,
        revenue: 0,
        quantity: 0,
      };
    }
    productMap[order.productName].revenue += order.amount;
    productMap[order.productName].quantity += order.quantity;
  });

  return Object.values(productMap)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
};

export const getCategoryDistribution = (filteredOrders) => {
  const map = {};
  filteredOrders.forEach((order) => {
    if (order.status === "Cancelled") return;
    map[order.category] = (map[order.category] || 0) + order.amount;
  });

  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};
