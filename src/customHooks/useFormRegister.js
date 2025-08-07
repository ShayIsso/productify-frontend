import { useState } from "react";
import { useEffectUpdate } from "./useEffectUpdate";

export function useFormRegister(initialState = {}, callBack) {

    const [fields, setFields] = useState({ ...initialState })

    useEffectUpdate(() => {
        callBack?.(fields)
    }, [fields])

    function handleChange({ target }) {
        let { name: field, value, type } = target
        switch (type) {
            case 'number':
            case 'range':
                value = +value
                break;
            case 'checkbox':
                value = target.checked
                break;
            case 'date':
                break;
        }
        setFields((prevFields) => ({ ...prevFields, [field]: value }))
    }

    function register(field, type = 'text') {
        return {
            name: field,
            id: field,
            type,
            onChange: handleChange,
            value: fields[field]
        }
    }

    return [register, setFields]
}
