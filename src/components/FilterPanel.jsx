import React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { RotateCcw } from "lucide-react";
import { categories, statuses } from "../data/orders";

export default function FilterPanel({ filters, onChange, onReset }) {
  const activeChips = [];

  if (filters.startDate && filters.endDate) {
    activeChips.push({
      key: "date",
      label: `${dayjs(filters.startDate).format("DD MMM")} – ${dayjs(
        filters.endDate
      ).format("DD MMM YYYY")}`,
    });
  }
  if (filters.category && filters.category !== "All") {
    activeChips.push({ key: "category", label: filters.category });
  }
  if (filters.status && filters.status !== "All") {
    activeChips.push({ key: "status", label: filters.status });
  }

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent sx={{ p: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="subtitle1" fontWeight={600}>
            Filters
          </Typography>
          <Button
            size="small"
            startIcon={<RotateCcw size={16} />}
            onClick={onReset}
            color="inherit"
          >
            Reset All
          </Button>
        </Box>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "1fr 1fr 1fr 1fr auto",
              },
              gap: 2,
              alignItems: "center",
            }}
          >
            <DatePicker
              label="Start Date"
              value={filters.startDate ? dayjs(filters.startDate) : null}
              onChange={(val) =>
                onChange({ ...filters, startDate: val ? val.toDate() : null })
              }
              slotProps={{ textField: { size: "small", fullWidth: true } }}
            />
            <DatePicker
              label="End Date"
              value={filters.endDate ? dayjs(filters.endDate) : null}
              onChange={(val) =>
                onChange({ ...filters, endDate: val ? val.toDate() : null })
              }
              slotProps={{ textField: { size: "small", fullWidth: true } }}
            />

            <FormControl size="small" fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={filters.category || "All"}
                label="Category"
                onChange={(e) =>
                  onChange({ ...filters, category: e.target.value })
                }
              >
                <MenuItem value="All">All Categories</MenuItem>
                {categories.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={filters.status || "All"}
                label="Status"
                onChange={(e) =>
                  onChange({ ...filters, status: e.target.value })
                }
              >
                <MenuItem value="All">All Statuses</MenuItem>
                {statuses.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </LocalizationProvider>

        {activeChips.length > 0 && (
          <Stack direction="row" spacing={1} sx={{ mt: 2 }} flexWrap="wrap" useFlexGap>
            {activeChips.map((chip) => (
              <Chip
                key={chip.key}
                label={chip.label}
                size="small"
                color="primary"
                variant="outlined"
              />
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
