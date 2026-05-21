import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import CartWidget from './CartWidget';

const NavBar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav>
      <ul className="navbar">
        <li>
          <Link to="/" className={`nav-link ${isActive('/')}`}>Inicio</Link>
        </li>
        <li>
          <Link to="/productos" className={`nav-link ${isActive('/productos')}`}>Productos</Link>
        </li>
        <li>
          <Link to="/carrito" className="cart-icon-container">
            <CartWidget />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
