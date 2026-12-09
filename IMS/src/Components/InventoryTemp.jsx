
import { useState, useEffect } from 'react';
import axios from 'axios';

function InventoryList({ refreshKey }) {

    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState('All');
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        const fetchProducts = async () => {

            try {
                setLoading(true);

                const response = await axios.get(
                    'http://localhost:5000/api/inventory',
                    {
                        params: { category }
                    }
                );

                setProducts(response.data);

            } catch (error) {
                console.error('Fetch error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, [category, refreshKey]);

    return (
        <div>

            <h2>Inventory Products</h2>

            <label>Filter by Category: </label>

            <select
                className="filter-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="All">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
                <option value="Clothing">Clothing</option>
                <option value="Groceries">Groceries</option>
            </select>

            {loading ? (
                <p>Loading inventory...</p>
            ) : (

                <table border="1" cellPadding="10" className="inventory-table">

                    <thead>
                        <tr>
                            <th>Product ID</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th>Price</th>
                        </tr>
                    </thead>

                    <tbody>

                        {products.length > 0 ? (

                            products.map((product) => (

                                <tr key={product.product_id}>
                                    <td>{product.product_id}</td>
                                    <td>{product.product_name}</td>
                                    <td>{product.category}</td>
                                    <td>{product.quantity}</td>
                                    <td>₹{product.price}</td>
                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="6">
                                    No products found
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            )}

        </div>
    );
}

export default InventoryList;
