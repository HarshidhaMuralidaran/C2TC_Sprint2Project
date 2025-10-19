import React from 'react';
import './ShopOwnerList.css';

const ShopOwnerList = ({ shopowners, fetchShopowners, setEditingShopowner }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/shopowners/${id}`, { method: 'DELETE' });
      fetchShopowners();
    } catch (error) {
      console.error('Error deleting shopowner:', error);
    }
  };

  return (
    <div className="list-container">
      <h2>Shopowner Records</h2>
      {shopowners.length === 0 ? (
        <p>No shopowners available.</p>
      ) : (
        <div className="grid">
          {shopowners.map((owner) => (
            <div key={owner.id} className="card">
              <h3>{owner.name}</h3>
              <p><strong>Email:</strong> {owner.email}</p>
              <p><strong>Phone:</strong> {owner.phone}</p>
              <p><strong>Shop:</strong> {owner.shopName}</p>
              <div className="buttons">
                <button onClick={() => setEditingShopowner(owner)}>Edit</button>
                <button onClick={() => handleDelete(owner.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopOwnerList;
