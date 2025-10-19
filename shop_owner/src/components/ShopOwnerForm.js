import React, { useState, useEffect } from 'react';
import './ShopOwnerForm.css';

const ShopOwnerForm = ({ fetchShopowners, editingShopowner, setEditingShopowner }) => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shopName, setShopName] = useState('');

  useEffect(() => {
    if (editingShopowner) {
      setId(editingShopowner.id);
      setName(editingShopowner.name);
      setEmail(editingShopowner.email);
      setPhone(editingShopowner.phone);
      setShopName(editingShopowner.shopName);
    } else {
      setId('');
      setName('');
      setEmail('');
      setPhone('');
      setShopName('');
    }
  }, [editingShopowner]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const shopowner = { name, email, phone, shopName };

    try {
      if (editingShopowner) {
        await fetch(`http://localhost:8080/shopowners/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(shopowner),
        });
      } else {
        await fetch('http://localhost:8080/shopowners', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(shopowner),
        });
      }

      fetchShopowners();
      setEditingShopowner(null);
      setId('');
      setName('');
      setEmail('');
      setPhone('');
      setShopName('');
    } catch (error) {
      console.error('Error saving shopowner:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingShopowner ? 'Edit Shopowner' : 'Add Shopowner'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
          required
        />
        <input
          type="text"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          placeholder="Shop Name"
          required
        />
        <button type="submit">{editingShopowner ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
};

export default ShopOwnerForm;
