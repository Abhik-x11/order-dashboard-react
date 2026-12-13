import {
  Box,
  Button,
  ButtonGroup,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import {
  ORDER_CATEGORIES,
  ORDER_STATUSES,
  ORDER_STATUS_CONFIG,
} from '../data/ordersData';

export default function FilterToolbar({
  startDate,
  endDate,
  category,
  status,
  activePreset,
  onStartDateChange,
  onEndDateChange,
  onCategoryChange,
  onStatusChange,
  onPresetSelect,
  onReset,
  hasActiveFilters,
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        border: '1px solid #e2e8f0',
        borderRadius: 3,
      }}
    >
      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', lg: 'center' }}
        justifyContent="space-between"
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
          <Typography variant="subtitle2" fontWeight={700} sx={{ mr: 0.5 }}>
            Date Range:
          </Typography>
          <ButtonGroup size="small" variant="outlined" aria-label="Date range presets">
            {[
              { id: 'all', label: 'All' },
              { id: '7d', label: '7D' },
              { id: '14d', label: '14D' },
              { id: '30d', label: '30D' },
            ].map((preset) => (
              <Button
                key={preset.id}
                variant={activePreset === preset.id ? 'contained' : 'outlined'}
                onClick={() => onPresetSelect(preset.id)}
              >
                {preset.label}
              </Button>
            ))}
          </ButtonGroup>

          <TextField
            label="From"
            type="date"
            size="small"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ minWidth: 150 }}
          />
          <TextField
            label="To"
            type="date"
            size="small"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ minWidth: 150 }}
          />
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 170 }}>
            <InputLabel id="category-filter-label">Category</InputLabel>
            <Select
              labelId="category-filter-label"
              label="Category"
              value={category}
              onChange={(e) => onCategoryChange(e.target.value)}
            >
              <MenuItem value="all">All Categories</MenuItem>
              {ORDER_CATEGORIES.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 165 }}>
            <InputLabel id="status-filter-label">Status</InputLabel>
            <Select
              labelId="status-filter-label"
              label="Status"
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
            >
              <MenuItem value="all">All Statuses</MenuItem>
              {ORDER_STATUSES.map((st) => (
                <MenuItem key={st} value={st}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      component="span"
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: ORDER_STATUS_CONFIG[st].chartColor,
                      }}
                    />
                    {st}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {hasActiveFilters && (
            <Button
              variant="outlined"
              color="inherit"
              size="medium"
              startIcon={<FilterAltOffIcon />}
              onClick={onReset}
              sx={{ borderColor: '#cbd5e1' }}
            >
              Reset
            </Button>
          )}
        </Box>
      </Stack>
    </Paper>
  );
}
