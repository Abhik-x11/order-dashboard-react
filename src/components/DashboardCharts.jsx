import { Box, Grid, Paper, Stack, Typography } from '@mui/material';
import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ORDER_STATUS_CONFIG } from '../data/ordersData';

function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function TrendTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <Paper elevation={3} sx={{ p: 1.5, border: '1px solid #e2e8f0' }}>
      <Typography variant="caption" fontWeight={700} display="block" mb={0.5}>
        {formatShortDate(label)}
      </Typography>
      {payload.map((entry) => (
        <Typography
          key={entry.name}
          variant="caption"
          display="block"
          sx={{ color: entry.color, fontWeight: 600 }}
        >
          {entry.name}:{' '}
          {entry.dataKey === 'revenue'
            ? `$${Number(entry.value).toLocaleString()}`
            : `${entry.value} units`}
        </Typography>
      ))}
    </Paper>
  );
}

function StatusPieTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  return (
    <Paper elevation={3} sx={{ p: 1.25, border: '1px solid #e2e8f0' }}>
      <Typography variant="caption" fontWeight={700} sx={{ color: item.payload.color }}>
        {item.name}: {item.value} order{item.value === 1 ? '' : 's'}
      </Typography>
    </Paper>
  );
}

export default function DashboardCharts({ trendData, statusPieData }) {
  return (
    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12, lg: 8 }}>
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            border: '1px solid #e2e8f0',
            borderRadius: 3,
            height: '100%',
          }}
        >
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight={700}>
              Revenue &amp; Sales Trend
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Daily revenue ($) and units sold across the selected filters
            </Typography>
          </Box>

          {trendData.length === 0 ? (
            <Box sx={{ height: 300, display: 'grid', placeItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                No order trend data matches the selected filters.
              </Typography>
            </Box>
          ) : (
            <Box sx={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={formatShortDate}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fontSize: 12, fill: '#4f46e5' }}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 12, fill: '#059669' }}
                  />
                  <Tooltip content={<TrendTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue ($)"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: '#4f46e5' }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="sales"
                    name="Sales (Units)"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: '#10b981' }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          )}
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            border: '1px solid #e2e8f0',
            borderRadius: 3,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box sx={{ mb: 1.5 }}>
            <Typography variant="h6" fontWeight={700}>
              Order Status
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Distribution across Completed, Processing, Pending &amp; Cancelled
            </Typography>
          </Box>

          {statusPieData.every((d) => d.value === 0) ? (
            <Box sx={{ height: 240, display: 'grid', placeItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                No orders match the current filters.
              </Typography>
            </Box>
          ) : (
            <Box sx={{ width: '100%', height: 230 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusPieData.filter((d) => d.value > 0)}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={3}
                  >
                    {statusPieData
                      .filter((d) => d.value > 0)
                      .map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                  </Pie>
                  <Tooltip content={<StatusPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          )}

          <Stack spacing={1} sx={{ mt: 'auto', pt: 1 }}>
            {statusPieData.map((item) => {
              const cfg = ORDER_STATUS_CONFIG[item.name];
              return (
                <Box
                  key={item.name}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    px: 1.25,
                    py: 0.75,
                    borderRadius: 2,
                    bgcolor: cfg.bgColor,
                    border: `1px solid ${cfg.borderColor}`,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      component="span"
                      sx={{
                        width: 9,
                        height: 9,
                        borderRadius: '50%',
                        bgcolor: cfg.chartColor,
                      }}
                    />
                    <Typography variant="caption" fontWeight={700} sx={{ color: cfg.color }}>
                      {item.name}
                    </Typography>
                  </Box>
                  <Typography variant="caption" fontWeight={700} sx={{ color: cfg.color }}>
                    {item.value}
                  </Typography>
                </Box>
              );
            })}
          </Stack>
        </Paper>
      </Grid>
    </Grid>
  );
}
