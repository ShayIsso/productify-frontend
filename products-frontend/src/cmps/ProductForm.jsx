import { useForm } from "../customHooks/useForm"

export function ProductForm({ product, onSaveProduct }) {
    const [formData, handleChange] = useForm(product)

    function handleSubmit(ev) {
        ev.preventDefault()
        onSaveProduct(formData)
    }

    const { name, sku, type, marketingDate, description } = formData

    return (
        <form className="product-form" onSubmit={handleSubmit}>
            <label>
                Name:
                <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={handleChange}
                    required
                />
            </label>

            <label>
                SKU:
                <input
                    type="number"
                    name="sku"
                    value={sku}
                    onChange={handleChange}
                    required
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

            <button className="btn save-btn">Save</button>
        </form>
    )
}
