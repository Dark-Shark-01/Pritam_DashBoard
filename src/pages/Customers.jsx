import React, { useMemo } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import { orders } from "../data/orders";
import { formatCurrency } from "../utils/formatCurrency";

export default function Customers() {
  const customers = useMemo(() => {
    const map = {};
    orders.forEach((o) => {
      if (!map[o.customerEmail]) {
        map[o.customerEmail] = {
          name: o.customerName,
          email: o.customerEmail,
          orders: 0,
          spent: 0,
        };
      }
      map[o.customerEmail].orders += 1;
      if (o.status !== "Cancelled") {
        map[o.customerEmail].spent += o.amount;
      }
    });
    return Object.values(map).sort((a, b) => b.spent - a.spent);
  }, []);

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={0.5}>
        Customers
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        {customers.length} unique customers
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "1fr 1fr 1fr",
          },
          gap: 2,
        }}
      >
        {customers.map((c) => (
          <Card key={c.email}>
            <CardContent sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <Avatar sx={{ bgcolor: "primary.main", width: 44, height: 44 }}>
                {c.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle2" fontWeight={600} noWrap>
                  {c.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {c.email}
                </Typography>
                <Typography variant="body2" mt={0.5}>
                  {c.orders} orders · {formatCurrency(c.spent)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
