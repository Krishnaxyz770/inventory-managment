import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ItemsPage from './pages/ItemsPage';
import CategoriesPage from './pages/CategoriesPage';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h1>Inventory Management</h1>
          <ul>
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/items">Items</Link></li>
            <li><Link to="/categories">Categories</Link></li>
          </ul>
        </nav>
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/items" element={<ItemsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>&copy; 2025 Inventory System. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
