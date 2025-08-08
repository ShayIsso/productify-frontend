import { useEffect, useMemo } from 'react'
import { debounce } from '../services/util.service'
import { useFormRegister } from '../customHooks/useFormRegister'
import { FaSearch, FaTimes } from 'react-icons/fa'
import { DateRangePicker } from './DateRangePicker'

const DEFAULT_FILTER = { term: '', type: '', dateFrom: '', dateTo: '' }

export function ProductFilter({ filterBy, onSetFilterBy }) {
    const debouncedSet = useMemo(() => debounce(onSetFilterBy, 400), [onSetFilterBy])
    const [register, setFields] = useFormRegister(filterBy, debouncedSet)

    useEffect(() => {
        setFields(prev =>
            JSON.stringify(prev) === JSON.stringify(filterBy) ? prev : { ...filterBy })
    }, [filterBy, setFields])

    function onClear() {
        setFields(DEFAULT_FILTER)
        onSetFilterBy(DEFAULT_FILTER)
    }

    function handleDateChange(field, value) {
        setFields(prev => ({ ...prev, [field]: value }))
    }

    return (
        <form className="product-filter" onSubmit={e => e.preventDefault()}>
            <div className="input-icon search">
                <FaSearch />
                <input
                    {...register('term')}
                    type="text"
                    placeholder="Search by name…"
                    autoComplete="off"
                />
            </div>

            <select {...register('type')}>
                <option value="">All types</option>
                <option value="vegetable">Vegetable</option>
                <option value="fruit">Fruit</option>
                <option value="field">Field</option>
            </select>

            <div className="date-range">
                <DateRangePicker
                    dateFrom={filterBy.dateFrom}
                    dateTo={filterBy.dateTo}
                    onDateChange={handleDateChange}
                />
            </div>

            <button type="button" className="clear-btn" onClick={onClear}>
                <FaTimes /> Clear
            </button>
        </form>
    )
}
