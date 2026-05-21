import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Item = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="item-card">
      <div className="item-img-wrapper">
        <img src={product.image} alt={product.name} className="item-img" />
      </div>
      <div className="item-info">
        <h3 className="item-title">{product.name}</h3>
        <p className="item-price">${product.price.toFixed(2)}</p>
        <p className="item-desc">{product.description}</p>
        
        <div className="item-actions">
          <Link to={`/producto/${product.id}`} className="item-btn">
            Ver detalles
          </Link>
          <button className="item-btn item-btn-primary" onClick={handleAddToCart}>
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  );
};

export default Item;
