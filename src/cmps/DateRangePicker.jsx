import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'

export function DateRangePicker({ dateFrom, dateTo, onDateChange }) {
  const fmt = 'DD/MM/YYYY'

  const baseProps = {
    format: fmt,
    defaultCalendarMonth: dayjs(),
    slotProps: {
      textField: {
        size: 'small',
        sx: { minWidth: 120, maxWidth: 160, flex: '1 1 120px' },
        InputProps: { readOnly: true }
      }
    }
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="date-range">
        <DatePicker
          {...baseProps}
          label="From"
          value={dateFrom ? dayjs(dateFrom) : null}
          onChange={(val) =>
            onDateChange('dateFrom', val ? dayjs(val).format('YYYY-MM-DD') : '')
          }
        />

        <DatePicker
          {...baseProps}
          label="To"
          value={dateTo ? dayjs(dateTo) : null}
          onChange={(val) =>
            onDateChange('dateTo', val ? dayjs(val).format('YYYY-MM-DD') : '')
          }
        />
      </div>
    </LocalizationProvider>
  )
}
