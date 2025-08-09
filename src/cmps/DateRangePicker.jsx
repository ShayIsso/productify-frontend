import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'

export function DateRangePicker({ dateFrom, dateTo, onChange }) {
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

  function toISO(val) {
    return val ? dayjs(val).format('YYYY-MM-DD') : ''
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="date-range">
        <DatePicker
          {...baseProps}
          label="From"
          value={dateFrom ? dayjs(dateFrom) : null}
          onChange={(val) =>
            onChange({ target: { name: 'dateFrom', value: toISO(val), type: 'date' } })
          }
        />

        <DatePicker
          {...baseProps}
          label="To"
          value={dateTo ? dayjs(dateTo) : null}
          onChange={(val) =>
            onChange({ target: { name: 'dateTo', value: toISO(val), type: 'date' } })
          }
        />
      </div>
    </LocalizationProvider>
  )
}
