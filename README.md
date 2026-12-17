# NEXORA — Order Intelligence

Premium Order Management & Analytics Dashboard built with React, Material UI, and Recharts.

## Features

- **5 Dynamic KPI Widgets**: Revenue, Sales, Orders, Customers, Recent Orders
- **Interactive Charts**: Revenue/Sales trend (Line) + Order Status (Donut)
- **Advanced Filtering**: Date range, Category, Status (combined filters)
- **Recent Orders Table**: Search, sort, pagination, status chips
- **Order Details Dialog**
- **CSV Export** of filtered data
- **Light / Dark Mode**
- **Fully Responsive** (Desktop → Mobile)
- **Realistic demo dataset** (50+ orders)

## Tech Stack

- React 18 + Vite
- Material UI (MUI)
- Recharts
- date-fns / dayjs
- Lucide React / MUI Icons

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page-level components
├── data/           # Demo orders dataset
├── utils/          # Calculations, filters, formatters, CSV export
├── theme/          # MUI theme (light + dark)
└── styles/         # Global CSS
```

## Assignment Requirements Covered

- All mandatory KPI widgets
- Recharts visualizations
- Working filters that update every widget
- Order status management
- CSV export
- Dark/Light mode
- Responsive design
- Clean architecture

---

**NEXORA** — Every order. Every insight. One dashboard.
