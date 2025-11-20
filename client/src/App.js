import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './styles/App.css';

// Import pages
import POS from './pages/POS';
import Ingredients from './pages/Ingredients';
import Recipes from './pages/Recipes';
import MenuItems from './pages/MenuItems';
import Orders from './pages/Orders';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="navbar-brand">
            <h1>Cafe POS System</h1>
          </div>
          <ul className="navbar-nav">
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/pos">POS</Link></li>
            <li><Link to="/ingredients">Ingredients</Link></li>
            <li><Link to="/recipes">Recipes</Link></li>
            <li><Link to="/menu-items">Menu</Link></li>
            <li><Link to="/orders">Orders</Link></li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pos" element={<POS />} />
            <Route path="/ingredients" element={<Ingredients />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/menu-items" element={<MenuItems />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
