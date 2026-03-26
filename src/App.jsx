import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('minerInventory');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [resourceId, setResourceId] = useState('');
  const [resourceName, setResourceName] = useState('');
  const [resourceQty, setResourceQty] = useState('');
  const [resourceRarity, setResourceRarity] = useState('Common');

  useEffect(() => {
    localStorage.setItem('minerInventory', JSON.stringify(inventory));
  }, [inventory]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!resourceName.trim() || !resourceQty) {
      alert('Please enter a Resource Name and Quantity');
      return;
    }

    if (resourceId) {
      // Editing existing
      setInventory(inventory.map(item => 
        item.id === resourceId 
          ? { ...item, name: resourceName, qty: resourceQty, rarity: resourceRarity }
          : item
      ));
    } else {
      // Adding new
      const newItem = {
        id: Date.now().toString(),
        name: resourceName,
        qty: resourceQty,
        rarity: resourceRarity
      };
      setInventory([...inventory, newItem]);
    }
    
    resetForm();
  };

  const handleEdit = (item) => {
    setResourceId(item.id);
    setResourceName(item.name);
    setResourceQty(item.qty);
    setResourceRarity(item.rarity);
  };

  const handleDelete = (id) => {
    setInventory(inventory.filter(item => item.id !== id));
    if (resourceId === id) {
      resetForm();
    }
  };

  const resetForm = () => {
    setResourceId('');
    setResourceName('');
    setResourceQty('');
    setResourceRarity('Common');
  };

  return (
    <div className="container">
      <h1>Miner App </h1>
      <p>Manage your mined resources in Local Storage</p>

      <form onSubmit={handleSave}>
        <h3>Add / Edit Resource</h3>
        
        <div className="form-group">
          <label htmlFor="resource-name">Resource Name</label>
          <input 
            type="text" 
            id="resource-name" 
            placeholder="e.g. Gold Ore" 
            value={resourceName}
            onChange={(e) => setResourceName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="resource-qty">Quantity</label>
          <input 
            type="number" 
            id="resource-qty" 
            placeholder="e.g. 150" 
            value={resourceQty}
            onChange={(e) => setResourceQty(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="resource-rarity">Rarity</label>
          <select 
            id="resource-rarity" 
            value={resourceRarity}
            onChange={(e) => setResourceRarity(e.target.value)}
          >
            <option value="Common">Common</option>
            <option value="Uncommon">Uncommon</option>
            <option value="Rare">Rare</option>
            <option value="Epic">Epic</option>
            <option value="Legendary">Legendary</option>
          </select>
        </div>

        <button type="submit">
          Save Resource
        </button>
        {resourceId && (
          <button type="button" onClick={resetForm} style={{ marginLeft: '10px' }}>
            Cancel Edit
          </button>
        )}
      </form>

      <div className="inventory-list">
        <h3>Inventory</h3>
        {inventory.length === 0 ? (
          <p>Your inventory is empty. Start mining!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Qty</th>
                <th>Rarity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.qty}</td>
                  <td>{item.rarity}</td>
                  <td className="action-buttons">
                    <button type="button" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(item.id)} className="delete-btn">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
