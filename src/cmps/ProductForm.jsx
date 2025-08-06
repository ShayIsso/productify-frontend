import { useForm } from "../customHooks/useForm"

export function ProductForm({ product, onSaveProduct, onCancel }) {
    const [formData, handleChange] = useForm(product)

    const { name, sku, type, marketingDate, description } = formData

    function handleSubmit(ev) {
        ev.preventDefault()

        const nameToSave = (name || '').trim()
        const skuNum = Number(sku)

        if (!nameToSave || nameToSave.length > 50) {
            return alert('Name is required and must be up to 50 characters')
        }

        if (!Number.isFinite(skuNum) || skuNum < 0) {
            return alert('SKU must be a positive number')
        }

        if (!type) {
            return alert('Please select a product type')
        }

        onSaveProduct(formData)
    }

    return (
        <form className="product-form" onSubmit={handleSubmit} noValidate>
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
                    onClick={() => {
                        if (window.confirm('Cancel and discard changes?')) onCancel()
                    }}
                >
                    Cancel
                </button>
            </section>
        </form>
    )
}
