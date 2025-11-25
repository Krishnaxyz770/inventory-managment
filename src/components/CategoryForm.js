import React, { useState, useEffect } from 'react';

function CategoryForm({ onSubmit, initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) {
      alert('Category name is required');
      return;
    }
    onSubmit(formData);
    setFormData({ name: '', description: '' });
  };

  return (
    <div className="container">
      <h3>{initialData ? 'Edit Category' : 'Add New Category'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} rows="3"></textarea>
        </div>
        <button type="submit" className="btn btn-primary">
          {initialData ? 'Update Category' : 'Add Category'}
        </button>
      </form>
    </div>
  );
}

export default CategoryForm;
