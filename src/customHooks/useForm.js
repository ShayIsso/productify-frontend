import { useState } from 'react'
import { useEffectUpdate } from '../customHooks/useEffectUpdate'

export function useForm(initialState, callBack) {

    const [fields, setFields] = useState({ ...initialState })

    useEffectUpdate(() => {
        callBack?.(fields)
    }, [fields])

    function handleChange({ target }) {
        let { name: field, value, type } = target
        switch (type) {
            case 'number':
            case 'range':
                value = value === '' ? '' : +value
                break;
            case 'checkbox':
                value = target.checked
                break;
            case 'date':
                break
            default:
                break;
        }
        setFields((prevFields) => ({ ...prevFields, [field]: value }))
    }

    return [fields, handleChange, setFields]
}