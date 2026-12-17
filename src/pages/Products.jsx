import React, { useMemo } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import { orders } from "../data/orders";
import { formatCurrency } from "../utils/formatCurrency";

export default function Products() {
  const products = useMemo(() => {
    const map = {};
    orders.forEach((o) => {
      if (!map[o.productName]) {
        map[o.productName] = {
          name: o.productName,
          category: o.category,
          sold: 0,
          revenue: 0,
        };
      }
      if (o.status !== "Cancelled") {
        map[o.productName].sold += o.quantity;
        map[o.productName].revenue += o.amount;
      }
    });
    return Object.values(map).sort((a, b) => b.revenue - a.revenue);
  }, []);

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={0.5}>
        Products
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        {products.length} products across categories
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
        {products.map((p) => (
          <Card key={p.name}>
            <CardContent>
              <Chip
                label={p.category}
                size="small"
                sx={{ mb: 1.5 }}
                color="primary"
                variant="outlined"
              />
              <Typography variant="subtitle1" fontWeight={600} mb={1}>
                {p.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {p.sold} units sold
              </Typography>
              <Typography variant="h6" fontWeight={700} mt={1}>
                {formatCurrency(p.revenue)}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
