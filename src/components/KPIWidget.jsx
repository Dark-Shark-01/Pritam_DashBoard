import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { TrendingUp, TrendingDown } from "lucide-react";
import { formatCurrency, formatNumber, formatPercentage } from "../utils/formatCurrency";

export default function KPIWidget({
  title,
  value,
  change,
  icon: Icon,
  isCurrency = false,
  subtitle,
  color = "#3563E9",
}) {
  const isPositive = change >= 0;

  return (
    <Card
      sx={{
        height: "100%",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: (theme) =>
            theme.palette.mode === "light"
              ? "0 8px 24px rgba(16, 24, 40, 0.08)"
              : "0 8px 24px rgba(0, 0, 0, 0.35)",
        },
      }}
    >
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 2.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: `${color}15`,
              color: color,
            }}
          >
            {Icon && <Icon size={22} strokeWidth={2} />}
          </Box>

          {change !== undefined && change !== null && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                px: 1,
                py: 0.4,
                borderRadius: 1.5,
                backgroundColor: isPositive
                  ? "rgba(22, 163, 74, 0.1)"
                  : "rgba(239, 68, 68, 0.1)",
                color: isPositive ? "#16A34A" : "#EF4444",
              }}
            >
              {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <Typography variant="caption" fontWeight={600}>
                {formatPercentage(change)}
              </Typography>
            </Box>
          )}
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 0.5, fontWeight: 500 }}
        >
          {title}
        </Typography>

        <Typography
          variant="h5"
          fontWeight={700}
          sx={{ letterSpacing: "-0.02em", mb: 0.5 }}
        >
          {isCurrency ? formatCurrency(value) : formatNumber(value)}
        </Typography>

        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
