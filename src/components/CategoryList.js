import React from 'react';

function CategoryList({ categories, onDelete, onEdit }) {
  if (!categories || categories.length === 0) {
    return <div className="container"><p>No categories found.</p></div>;
  }

  return (
    <div className="container">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(cat => (
            <tr key={cat._id}>
              <td>{cat.name}</td>
              <td>{cat.description || 'N/A'}</td>
              <td>{new Date(cat.createdAt).toLocaleDateString()}</td>
              <td>
                <button className="btn btn-secondary" onClick={() => onEdit(cat)} style={{ marginRight: '0.5rem' }}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(cat._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CategoryList;
