import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import Divider from "@mui/material/Divider";

export default function Settings({ mode, onThemeToggle }) {
  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={0.5}>
        Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Manage your dashboard preferences.
      </Typography>

      <Card sx={{ maxWidth: 520 }}>
        <CardContent>
          <Typography variant="subtitle1" fontWeight={600} mb={2}>
            Appearance
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={mode === "dark"}
                onChange={onThemeToggle}
                color="primary"
              />
            }
            label={mode === "dark" ? "Dark Mode" : "Light Mode"}
          />

          <Divider sx={{ my: 2.5 }} />

          <Typography variant="subtitle1" fontWeight={600} mb={1}>
            About NEXORA
          </Typography>
          <Typography variant="body2" color="text.secondary">
            NEXORA — Order Intelligence
            <br />
            Every order. Every insight. One dashboard.
            <br />
            Version 1.0.0 · Assignment 11
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
