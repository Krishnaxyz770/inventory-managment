import React from 'react';

function ItemList({ items, onDelete, onEdit }) {
  if (!items || items.length === 0) {
    return <div className="container"><p>No items found.</p></div>;
  }

  return (
    <div className="container">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item._id} style={item.quantity < 10 ? { backgroundColor: '#fadbd8' } : {}}>
              <td>{item.name}</td>
              <td>{item.sku}</td>
              <td>{item.category?.name || 'N/A'}</td>
              <td>
                <span style={item.quantity < 10 ? { color: '#c0392b', fontWeight: 'bold' } : {}}>
                  {item.quantity}
                </span>
              </td>
              <td>${item.price.toFixed(2)}</td>
              <td>{item.location || 'N/A'}</td>
              <td>
                <button className="btn btn-secondary" onClick={() => onEdit(item)} style={{ marginRight: '0.5rem' }}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(item._id)}>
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

export default ItemList;
