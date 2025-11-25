import React, { useState, useEffect } from 'react';

function ItemForm({ categories, onSubmit, initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    description: '',
    category: '',
    quantity: 0,
    price: 0,
    location: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        sku: initialData.sku || '',
        description: initialData.description || '',
        category: initialData.category?._id || '',
        quantity: initialData.quantity || 0,
        price: initialData.price || 0,
        location: initialData.location || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'price' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.sku) {
      alert('Name and SKU are required');
      return;
    }
    onSubmit(formData);
    setFormData({
      name: '',
      sku: '',
      description: '',
      category: '',
      quantity: 0,
      price: 0,
      location: '',
    });
  };

  return (
    <div className="container">
      <h3>{initialData ? 'Edit Item' : 'Add New Item'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>SKU *</label>
          <input type="text" name="sku" value={formData.sku} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} rows="3"></textarea>
        </div>
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">-- Select Category --</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat._id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Quantity</label>
          <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} min="0" />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} min="0" step="0.01" />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input type="text" name="location" value={formData.location} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary">
          {initialData ? 'Update Item' : 'Add Item'}
        </button>
      </form>
    </div>
  );
}

export default ItemForm;
