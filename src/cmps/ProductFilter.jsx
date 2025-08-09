import { useEffect, useRef } from 'react'
import { useForm } from '../customHooks/useForm'
import { debounce } from '../services/util.service'
import { FaSearch, FaTimes } from 'react-icons/fa'
import { DateRangePicker } from './DateRangePicker'

export function ProductFilter({ filterBy, onSetFilterBy, onClear }) {

    const onSetFilterByDebounce = useRef(debounce(onSetFilterBy, 400)).current

    const [filterByToEdit, handleChange, setFields] = useForm(filterBy, onSetFilterByDebounce)

    useEffect(() => {
        if (JSON.stringify(filterByToEdit) !== JSON.stringify(filterBy)) {
            setFields(filterBy)
        }
    }, [filterBy])

    const { term, type, dateFrom, dateTo } = filterByToEdit
    return (
        <form className="product-filter" onSubmit={e => e.preventDefault()}>
            <div className="input-icon search">
                <FaSearch />
                <input
                    name='term'
                    type="text"
                    value={term}
                    onChange={handleChange}
                    placeholder="Search by name…"
                    autoComplete="off"
                />
            </div>

            <select name="type" value={type} onChange={handleChange}>
                <option value="">All types</option>
                <option value="vegetable">Vegetable</option>
                <option value="fruit">Fruit</option>
                <option value="field">Field</option>
            </select>

            <div className="date-range">
                <DateRangePicker
                    dateFrom={dateFrom}
                    dateTo={dateTo}
                    onChange={handleChange}
                />
            </div>

            <button type="button" className="clear-btn" onClick={onClear}>
                <FaTimes /> Clear
            </button>
        </form>
    )
}
