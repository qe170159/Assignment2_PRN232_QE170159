import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navigation.css';

export const Navigation = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🛍️ E-Shop
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/cart" className={`nav-link ${isActive('/cart')}`}>
              Cart ({cart.length})
            </Link>
          </li>

          {user && (
            <>
              <li className="nav-item">
                <Link to="/products/manage" className={`nav-link ${isActive('/products/manage')}`}>
                  Manage Products
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/orders" className={`nav-link ${isActive('/orders')}`}>
                  Orders
                </Link>
              </li>
            </>
          )}

          {!user ? (
            <>
              <li className="nav-item">
                <Link to="/login" className={`nav-link ${isActive('/login')}`}>
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className={`nav-link ${isActive('/register')}`}>
                  Register
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <span className="nav-user">Hello, {user.name || user.email}</span>
              </li>
              <li className="nav-item">
                <button className="nav-logout" onClick={logout}>
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};
