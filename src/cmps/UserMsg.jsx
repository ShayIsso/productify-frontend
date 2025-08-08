import { useState, useEffect, useRef } from 'react'
import { eventBus, SHOW_MSG } from '../services/event-bus.service.js'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CancelIcon from '@mui/icons-material/Cancel'

export function UserMsg() {
    const [msg, setMsg] = useState(null)
    const timeoutIdRef = useRef()

    useEffect(() => {
        const unsubscribe = eventBus.on(SHOW_MSG, msg => {
            setMsg(msg)
            if (timeoutIdRef.current) {
                clearTimeout(timeoutIdRef.current)
                timeoutIdRef.current = null
            }
            timeoutIdRef.current = setTimeout(closeMsg, 3000)
        })

        return () => {
            clearTimeout(timeoutIdRef.current)
            unsubscribe()
        }
    }, [])

    function closeMsg() {
        setMsg(null)
    }

    if (!msg) return <span style={{ position: 'absolute' }}></span>

    return (
        <section className={`user-msg ${msg.type} show`}>
            <span className="icon">
                {msg.type === 'success'
                    ? <CheckCircleIcon />
                    : <CancelIcon />}
            </span>
            {msg.txt}
        </section>
    )
}
