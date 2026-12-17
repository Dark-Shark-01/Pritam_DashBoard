import React, { useMemo } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid2";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { orders } from "../data/orders";
import { getCategoryDistribution, getTopProducts } from "../utils/calculations";
import { formatCurrency } from "../utils/formatCurrency";

const COLORS = ["#3563E9", "#16A34A", "#F59E0B", "#8B5CF6", "#EF4444", "#06B6D4", "#EC4899"];

export default function Analytics() {
  const categoryData = useMemo(() => getCategoryDistribution(orders), []);
  const topProducts = useMemo(() => getTopProducts(orders, 6), []);

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={0.5}>
        Analytics
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Deep dive into sales performance and category insights.
      </Typography>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: 400 }}>
            <CardContent sx={{ height: "100%" }}>
              <Typography variant="h6" fontWeight={600} mb={2}>
                Category Revenue
              </Typography>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={categoryData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{ borderRadius: 8 }}
                  />
                  <Bar dataKey="value" fill="#3563E9" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: 400 }}>
            <CardContent sx={{ height: "100%" }}>
              <Typography variant="h6" fontWeight={600} mb={2}>
                Category Share
              </Typography>
              <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    labelLine={false}
                  >
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => formatCurrency(v)} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} mb={2}>
                Top Selling Products
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {topProducts.map((p, i) => (
                  <Box
                    key={p.name}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: "action.hover",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Typography
                        variant="body2"
                        fontWeight={700}
                        color="primary"
                        sx={{ width: 24 }}
                      >
                        #{i + 1}
                      </Typography>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          {p.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {p.category} · {p.quantity} units
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" fontWeight={700}>
                      {formatCurrency(p.revenue)}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
