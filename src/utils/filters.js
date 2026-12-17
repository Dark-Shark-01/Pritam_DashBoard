import { parseISO, isWithinInterval, startOfDay, endOfDay } from "date-fns";

export const filterOrders = (orders, filters) => {
  const { startDate, endDate, category, status, search } = filters;

  return orders.filter((order) => {
    // Date range filter
    if (startDate && endDate) {
      const orderDate = parseISO(order.orderDate);
      const start = startOfDay(startDate);
      const end = endOfDay(endDate);
      if (!isWithinInterval(orderDate, { start, end })) {
        return false;
      }
    }

    // Category filter
    if (category && category !== "All") {
      if (order.category !== category) return false;
    }

    // Status filter
    if (status && status !== "All") {
      if (order.status !== status) return false;
    }

    // Search filter
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      const matches =
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.productName.toLowerCase().includes(q) ||
        order.customerEmail.toLowerCase().includes(q);
      if (!matches) return false;
    }

    return true;
  });
};
