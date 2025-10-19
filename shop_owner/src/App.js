import React, { useState, useEffect } from 'react';
import './App.css';
import ShopOwnerForm from './components/ShopOwnerForm';
import ShopOwnerList from './components/ShopOwnerList';

const App = () => {
  const [shopowners, setShopowners] = useState([]);
  const [editingShopowner, setEditingShopowner] = useState(null);

  useEffect(() => {
    fetchShopowners();
  }, []);

  const fetchShopowners = async () => {
    try {
      const response = await fetch('http://localhost:8080/shopowners');
      const data = await response.json();
      setShopowners(data);
    } catch (error) {
      console.error('Error fetching shopowners:', error);
    }
  };

  return (
    <div className="App">
      <h1>Shopowner Management System</h1>
      <ShopOwnerForm
        fetchShopowners={fetchShopowners}
        editingShopowner={editingShopowner}
        setEditingShopowner={setEditingShopowner}
      />
      <ShopOwnerList
        shopowners={shopowners}
        fetchShopowners={fetchShopowners}
        setEditingShopowner={setEditingShopowner}
      />
    </div>
  );
};

export default App;
