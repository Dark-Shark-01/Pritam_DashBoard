export const exportOrdersToCSV = (orders, filename) => {
  if (!orders || orders.length === 0) {
    return false;
  }

  const headers = [
    "Order ID",
    "Customer",
    "Email",
    "Product",
    "Category",
    "Date",
    "Amount",
    "Quantity",
    "Payment Method",
    "Status",
  ];

  const rows = orders.map((o) => [
    o.id,
    o.customerName,
    o.customerEmail,
    o.productName,
    o.category,
    o.orderDate,
    o.amount,
    o.quantity,
    o.paymentMethod,
    o.status,
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row
        .map((cell) => {
          const str = String(cell ?? "");
          if (str.includes(",") || str.includes('"') || str.includes("\n")) {
            return `"${str.replace(/"/g, '""')}"`;
          }
          return str;
        })
        .join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename || `nexora-orders-${new Date().toISOString().slice(0, 10)}.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
};
