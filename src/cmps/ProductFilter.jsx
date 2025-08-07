import { useEffect, useMemo } from 'react'
import { debounce } from '../services/util.service'
import { useFormRegister } from '../customHooks/useFormRegister'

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

    return (
        <form className="product-filter" onSubmit={e => e.preventDefault()}>
            <input {...register('term')} placeholder="Search by name..." autoComplete="off" />

            <select {...register('type')}>
                <option value="">All types</option>
                <option value="vegetable">Vegetable</option>
                <option value="fruit">Fruit</option>
                <option value="field">Field</option>
            </select>

            <div className="date-filter">
                <label htmlFor='dateFrom'>From date:</label>
                <input {...register('dateFrom', 'date')} title="From date" />

                <label htmlFor='dateTo'>To date:</label>
                <input {...register('dateTo', 'date')} title="To date" />
            </div>

            <button type="button" className="btn clear-btn" onClick={onClear}>Clear</button>
        </form>
    )
}
