
import { useState } from 'react';

import InventoryForm from './Components/InventoryForm';
import InventoryList from './Components/InventoryTemp';

import './App.css';

function App() {

    const [refreshKey, setRefreshKey] = useState(0);

    const refreshInventory = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="container">

            <h1>Inventory Management System</h1>

            <InventoryForm
                onUpdated={refreshInventory}
            />

            <hr />

            <InventoryList
                refreshKey={refreshKey}
            />

        </div>
    );
}

export default App;
