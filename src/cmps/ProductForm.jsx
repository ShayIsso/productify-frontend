import { useState } from 'react'
import { useForm } from "../customHooks/useForm"
import { useUnsavedWarning } from "../customHooks/useUnsavedWarning"
import { ConfirmDialog } from "./ComfirmDialog"
import CloseIcon from '@mui/icons-material/Close'
import { IconButton } from '@mui/material'
import { showErrorMsg } from '../services/event-bus.service'

export function ProductForm({ product, onSaveProduct, onCancel }) {
    const [formData, handleChange] = useForm(product)
    const [isConfirmOpen, setIsConfirmOpen] = useState(false)

    const isDirty = JSON.stringify(formData) !== JSON.stringify(product)

    useUnsavedWarning(isDirty)

    const { name, sku, type, marketingDate, description } = formData

    function handleSubmit(ev) {
        ev.preventDefault()

        const nameToSave = (name || '').trim()
        const skuNum = Number(sku)

        if (!nameToSave || nameToSave.length > 50) {
            showErrorMsg('Name is required and must be up to 50 characters')
        }

        if (!Number.isFinite(skuNum) || skuNum < 0) {
            return showErrorMsg('SKU must be a positive number')
        }

        if (!type) {
            return showErrorMsg('Please select a product type')
        }

        onSaveProduct(formData)
    }

    return (
        <>
            <form className="product-form" onSubmit={handleSubmit} noValidate>
                <IconButton
                    aria-label="close"
                    onClick={() => setIsConfirmOpen(true)}
                    className="form-close-btn"
                >
                    <CloseIcon />
                </IconButton>

                {formData.number != null && (
                    <label>
                        Product Number:
                        <input type="text" value={formData.number} readOnly />
                    </label>
                )}

                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={name}
                        onChange={handleChange}
                        required
                        maxLength={50}
                    />
                </label>

                <label>
                    SKU:
                    <input
                        type="number"
                        name="sku"
                        value={sku === 0 || sku ? sku : ''}
                        onChange={handleChange}
                        required
                        min={0}
                    />
                </label>

                <label>
                    Type:
                    <select name="type" value={type} onChange={handleChange} required>
                        <option value="">-- Select Type --</option>
                        <option value="vegetable">Vegetable</option>
                        <option value="fruit">Fruit</option>
                        <option value="field">Field</option>
                    </select>
                </label>

                <label>
                    Marketing Date:
                    <input
                        type="date"
                        name="marketingDate"
                        value={marketingDate}
                        onChange={handleChange}
                        required
                    />
                </label>

                <label>
                    Description:
                    <textarea
                        name="description"
                        value={description}
                        onChange={handleChange}
                    />
                </label>

                <section className="form-actions flex space-between">
                    <button type="submit" className="btn save-btn">Save</button>
                    <button
                        type="button"
                        className="btn cancel-btn"
                        onClick={() => setIsConfirmOpen(true)}
                    >
                        Cancel
                    </button>
                </section>
            </form>

            <ConfirmDialog
                open={isConfirmOpen}
                title="Discard changes?"
                text="All unsaved changes will be lost."
                onCancel={() => setIsConfirmOpen(false)}
                onConfirm={onCancel}
            />
        </>
    )
}
