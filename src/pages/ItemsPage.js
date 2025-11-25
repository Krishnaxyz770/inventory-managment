import React, { useState, useEffect } from 'react';
import { itemsAPI, categoriesAPI } from '../services/api';
import ItemForm from '../components/ItemForm';
import ItemList from '../components/ItemList';

function ItemsPage() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchItems();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await categoriesAPI.getAll();
      setCategories(res.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const fetchItems = async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      const res = await itemsAPI.getAll(1, 50, query);
      setItems(res.data.items);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch items');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    fetchItems(e.target.value);
  };

  const handleAddItem = async (formData) => {
    try {
      if (editingItem) {
        await itemsAPI.update(editingItem._id, formData);
        setEditingItem(null);
      } else {
        await itemsAPI.create(formData);
      }
      setShowForm(false);
      fetchItems(searchQuery);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save item');
    }
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await itemsAPI.delete(id);
      fetchItems(searchQuery);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete item');
    }
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  return (
    <div>
      <h2>Items</h2>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="container">
        <input
          type="text"
          placeholder="Search items by name, SKU, or description..."
          value={searchQuery}
          onChange={handleSearch}
          style={{ padding: '0.75rem', width: '100%', marginBottom: '1rem' }}
        />
        <button className="btn btn-primary" onClick={() => { setEditingItem(null); setShowForm(!showForm); }}>
          {showForm ? 'Cancel' : 'Add Item'}
        </button>
      </div>

      {showForm && (
        <ItemForm
          categories={categories}
          onSubmit={handleAddItem}
          initialData={editingItem}
        />
      )}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <ItemList items={items} onDelete={handleDeleteItem} onEdit={handleEditItem} />
      )}
    </div>
  );
}

export default ItemsPage;
