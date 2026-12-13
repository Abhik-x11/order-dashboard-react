# OrderPulse — Assignment 11: React Order Management Dashboard

An analytics dashboard for an Order Management System built with **React**, **Material UI (MUI)**, and **Recharts**.

## Features

- **Summary Widgets**: Live KPI cards for **Revenue**, **Sales (units)**, **Orders**, and **Customers**.
- **Interactive Charts (Recharts)**:
  - **Line Chart**: Daily **Revenue / Sales Trend**.
  - **Pie Chart**: **Order Status** distribution (`Completed`, `Processing`, `Pending`, `Cancelled`).
- **Colored Status Indicators**: Color-coded Material UI chips and legend cards for `Completed` (green), `Processing` (blue), `Pending` (amber), and `Cancelled` (red).
- **Recent Orders Table**: Paginated & searchable Material UI table displaying order ID, date, customer, product, category, units, amount, and status.
- **Multi-Dimensional Filtering**: Filter all widgets, charts, and table rows by **Date Range** (presets + custom dates), **Category**, and **Status**.

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
