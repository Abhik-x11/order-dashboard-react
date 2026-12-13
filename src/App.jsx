import { useMemo, useState } from 'react';
import {
  AppBar,
  Box,
  Chip,
  Container,
  CssBaseline,
  Stack,
  ThemeProvider,
  Toolbar,
  Typography,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DashboardCharts from './components/DashboardCharts';
import FilterToolbar from './components/FilterToolbar';
import KpiWidgets from './components/KpiWidgets';
import RecentOrdersTable from './components/RecentOrdersTable';
import {
  ORDERS_DATA,
  ORDER_STATUSES,
  ORDER_STATUS_CONFIG,
} from './data/ordersData';
import theme from './theme';

const LATEST_DATE = '2026-12-13';

function shiftDays(isoDate, deltaDays) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export default function App() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [activePreset, setActivePreset] = useState('all');

  function handlePresetSelect(preset) {
    setActivePreset(preset);
    if (preset === 'all') {
      setStartDate('');
      setEndDate('');
    } else if (preset === '7d') {
      setStartDate(shiftDays(LATEST_DATE, -6));
      setEndDate(LATEST_DATE);
    } else if (preset === '14d') {
      setStartDate(shiftDays(LATEST_DATE, -13));
      setEndDate(LATEST_DATE);
    } else if (preset === '30d') {
      setStartDate(shiftDays(LATEST_DATE, -29));
      setEndDate(LATEST_DATE);
    }
  }

  function handleStartDateChange(value) {
    setStartDate(value);
    setActivePreset('custom');
  }

  function handleEndDateChange(value) {
    setEndDate(value);
    setActivePreset('custom');
  }

  function handleReset() {
    setStartDate('');
    setEndDate('');
    setCategory('all');
    setStatus('all');
    setActivePreset('all');
  }

  const filteredOrders = useMemo(() => {
    return ORDERS_DATA.filter((order) => {
      if (startDate && order.orderDate < startDate) return false;
      if (endDate && order.orderDate > endDate) return false;
      if (category !== 'all' && order.category !== category) return false;
      if (status !== 'all' && order.status !== status) return false;
      return true;
    });
  }, [startDate, endDate, category, status]);

  const metrics = useMemo(() => {
    let revenue = 0;
    let sales = 0;
    let completedCount = 0;
    const customers = new Set();

    for (const order of filteredOrders) {
      revenue += order.amount;
      sales += order.unitsSold;
      customers.add(order.customerEmail);
      if (order.status === 'Completed') completedCount += 1;
    }

    return {
      revenue,
      sales,
      ordersCount: filteredOrders.length,
      customersCount: customers.size,
      completedCount,
    };
  }, [filteredOrders]);

  const trendData = useMemo(() => {
    const byDate = {};
    for (const order of filteredOrders) {
      if (!byDate[order.orderDate]) {
        byDate[order.orderDate] = {
          date: order.orderDate,
          revenue: 0,
          sales: 0,
        };
      }
      byDate[order.orderDate].revenue += order.amount;
      byDate[order.orderDate].sales += order.unitsSold;
    }
    return Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredOrders]);

  const statusPieData = useMemo(() => {
    const counts = ORDER_STATUSES.reduce((acc, st) => {
      acc[st] = 0;
      return acc;
    }, {});

    for (const order of filteredOrders) {
      if (counts[order.status] !== undefined) {
        counts[order.status] += 1;
      }
    }

    return ORDER_STATUSES.map((st) => ({
      name: st,
      value: counts[st],
      color: ORDER_STATUS_CONFIG[st].chartColor,
    }));
  }, [filteredOrders]);

  const hasActiveFilters =
    Boolean(startDate) || Boolean(endDate) || category !== 'all' || status !== 'all';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 6 }}>
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: '#ffffff',
            color: 'text.primary',
            borderBottom: '1px solid #e2e8f0',
          }}
        >
          <Toolbar sx={{ maxWidth: 1320, width: '100%', mx: 'auto', py: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2.5,
                  bgcolor: 'primary.main',
                  color: '#ffffff',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <DashboardIcon />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={800} lineHeight={1.2}>
                  OrderPulse Dashboard
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Order Management System Analytics
                </Typography>
              </Box>
            </Box>

            <Chip
              label={`${filteredOrders.length} / ${ORDERS_DATA.length} Orders`}
              color="primary"
              variant="outlined"
              sx={{ fontWeight: 700 }}
            />
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ maxWidth: '1320px !important', mt: 3 }}>
          <Stack spacing={3}>
            <FilterToolbar
              startDate={startDate}
              endDate={endDate}
              category={category}
              status={status}
              activePreset={activePreset}
              onStartDateChange={handleStartDateChange}
              onEndDateChange={handleEndDateChange}
              onCategoryChange={setCategory}
              onStatusChange={setStatus}
              onPresetSelect={handlePresetSelect}
              onReset={handleReset}
              hasActiveFilters={hasActiveFilters}
            />

            <KpiWidgets
              revenue={metrics.revenue}
              sales={metrics.sales}
              ordersCount={metrics.ordersCount}
              customersCount={metrics.customersCount}
              completedCount={metrics.completedCount}
            />

            <DashboardCharts trendData={trendData} statusPieData={statusPieData} />

            <RecentOrdersTable orders={filteredOrders} />
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
