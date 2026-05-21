import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, clearCart, cartTotalPrice } = useContext(CartContext);
  const [showModal, setShowModal] = useState(false);

  const handleCheckout = () => {
    setShowModal(true);
    clearCart();
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const renderModal = () => {
    if (!showModal) return null;
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom: '1rem'}}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <h2>¡Pago Realizado!</h2>
          <p>Tu compra se ha procesado exitosamente.</p>
          <button className="btn" onClick={closeModal} style={{marginTop: '1.5rem'}}>Cerrar</button>
        </div>
      </div>
    );
  };

  if (cart.length === 0) {
    return (
      <>
        {renderModal()}
        <div className="cart-container">
          <svg className="cart-icon-large" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <h2>El carrito esta vacio</h2>
          <p style={{ color: 'var(--text-color-secondary)', margin: '1rem 0 2rem' }}>Mira los productos que te pueden llegar a gustar.</p>
          <Link to="/productos" className="btn">Continuar</Link>
        </div>
      </>
    );
  }

  return (
    <>
      {renderModal()}
      <div className="cart-view-container">
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Tu carrito de compras</h2>
        
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-price">${item.price.toFixed(2)} x {item.quantity}</p>
              </div>
              <div className="cart-item-actions">
                <p className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</p>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Eliminar</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Total: ${cartTotalPrice.toFixed(2)}</h3>
          <div className="cart-summary-actions">
            <button className="btn" style={{ background: 'transparent', border: '1px solid var(--border-color)' }} onClick={clearCart}>Eliminar todo</button>
            <button className="btn" onClick={handleCheckout}>Pagar</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
