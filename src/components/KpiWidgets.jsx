import { Avatar, Box, Grid, Paper, Typography } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

function formatCurrency(val) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(val);
}

export default function KpiWidgets({ revenue, sales, ordersCount, customersCount, completedCount }) {
  const completionRate = ordersCount > 0 ? Math.round((completedCount / ordersCount) * 100) : 0;
  const avgOrderValue = ordersCount > 0 ? Math.round(revenue / ordersCount) : 0;

  const cards = [
    {
      title: 'Revenue',
      value: formatCurrency(revenue),
      subtitle: `Avg ${formatCurrency(avgOrderValue)} per order`,
      icon: <AttachMoneyIcon />,
      iconBg: '#eef2ff',
      iconColor: '#4f46e5',
    },
    {
      title: 'Sales',
      value: `${sales.toLocaleString()} units`,
      subtitle: 'Total items sold in selection',
      icon: <TrendingUpIcon />,
      iconBg: '#ecfdf5',
      iconColor: '#059669',
    },
    {
      title: 'Orders',
      value: ordersCount.toLocaleString(),
      subtitle: `${completionRate}% completed rate`,
      icon: <ShoppingBagIcon />,
      iconBg: '#eff6ff',
      iconColor: '#2563eb',
    },
    {
      title: 'Customers',
      value: customersCount.toLocaleString(),
      subtitle: 'Unique buyers in selection',
      icon: <PeopleAltIcon />,
      iconBg: '#fffbeb',
      iconColor: '#d97706',
    },
  ];

  return (
    <Grid container spacing={2.5}>
      {cards.map((card) => (
        <Grid key={card.title} size={{ xs: 12, sm: 6, md: 3 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              border: '1px solid #e2e8f0',
              borderRadius: 3,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
                {card.title}
              </Typography>
              <Avatar
                sx={{
                  width: 38,
                  height: 38,
                  bgcolor: card.iconBg,
                  color: card.iconColor,
                }}
              >
                {card.icon}
              </Avatar>
            </Box>
            <Typography variant="h4" fontWeight={700} letterSpacing="-0.02em">
              {card.value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {card.subtitle}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
