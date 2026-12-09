
import { useState } from 'react';
import axios from 'axios';

function InventoryForm({ onUpdated }) {

    const [mode, setMode] = useState('add');

    const [form, setForm] = useState({
        productId: '',
        name: '',
        category: '',
        quantity: '',
        price: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    const resetForm = () => {
        setForm({
            productId: '',
            name: '',
            category: '',
            quantity: '',
            price: ''
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            let response;

            const url = 'http://localhost:5000/api/inventory';

            if (mode === 'add') {

                response = await axios.post(url, {
                    product_id: form.productId,
                    product_name: form.name,
                    category: form.category,
                    quantity: Number(form.quantity),
                    price: Number(form.price)
                });

            }

            else if (mode === 'update') {

                response = await axios.put(
                    `${url}/${form.productId}`,
                    {
                        product_name: form.name,
                        category: form.category,
                        quantity: Number(form.quantity),
                        price: Number(form.price)
                    }
                );

            }

            else if (mode === 'delete') {

                const confirmed = window.confirm(
                    `Delete product ${form.productId}?`
                );

                if (!confirmed) return;

                response = await axios.delete(
                    `${url}/${form.productId}`
                );

            }

            alert(response.data.message);

            resetForm();

            if (onUpdated) {
                onUpdated();
            }

        } catch (error) {

            console.error(
                'Inventory Error:',
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                'Operation failed!'
            );

        }
    };

    return (

        <div className="form-container">

            <h2 style={{ textAlign: 'center' }}>
                Inventory Management
            </h2>

            <div className="action-buttons">

                

                <button
                    type="button"
                    onClick={() => setMode('update')}
                >
                    Update
                </button>

                <button
                    type="button"
                    onClick={() => setMode('delete')}
                >
                    Delete
                </button>

            </div>

            <form onSubmit={handleSubmit}>

                <input
                    name="productId"
                    placeholder="Product ID"
                    value={form.productId}
                    onChange={handleChange}
                    required
                />

                {mode !== 'delete' && (

                    <>

                        <input
                            name="name"
                            placeholder="Product Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">
                                Select Category
                            </option>

                            <option value="Electronics">
                                Electronics
                            </option>

                            <option value="Furniture">
                                Furniture
                            </option>

                            <option value="Clothing">
                                Clothing
                            </option>

                            <option value="Groceries">
                                Groceries
                            </option>

                        </select>

                        <input
                            type="number"
                            name="quantity"
                            placeholder="Quantity"
                            min="0"
                            value={form.quantity}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="number"
                            name="price"
                            placeholder="Price"
                            min="0"
                            step="0.01"
                            value={form.price}
                            onChange={handleChange}
                            required
                        />

                    </>

                )}

                <button type="submit">
                    {mode === 'add' && 'Add Product'}
                    {mode === 'update' && 'Update Product'}
                    {mode === 'delete' && 'Delete Product'}
                </button>

            </form>

        </div>
    );
}

export default InventoryForm;
