import React, { useState, useEffect } from 'react';
import { categoriesAPI } from '../services/api';
import CategoryForm from '../components/CategoryForm';
import CategoryList from '../components/CategoryList';

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await categoriesAPI.getAll();
      setCategories(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (formData) => {
    try {
      if (editingCategory) {
        await categoriesAPI.update(editingCategory._id, formData);
        setEditingCategory(null);
      } else {
        await categoriesAPI.create(formData);
      }
      setShowForm(false);
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save category');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await categoriesAPI.delete(id);
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete category');
    }
  };

  const handleEditCategory = (cat) => {
    setEditingCategory(cat);
    setShowForm(true);
  };

  return (
    <div>
      <h2>Categories</h2>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="container">
        <button className="btn btn-primary" onClick={() => { setEditingCategory(null); setShowForm(!showForm); }}>
          {showForm ? 'Cancel' : 'Add Category'}
        </button>
      </div>

      {showForm && (
        <CategoryForm
          onSubmit={handleAddCategory}
          initialData={editingCategory}
        />
      )}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <CategoryList categories={categories} onDelete={handleDeleteCategory} onEdit={handleEditCategory} />
      )}
    </div>
  );
}

export default CategoriesPage;
