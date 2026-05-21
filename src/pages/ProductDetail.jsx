import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch('/products.json')
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p.id === parseInt(id));
        setProduct(found);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '4rem' }}>Cargando detalles de los productos...</div>;
  
  if (!product) return (
    <div style={{ textAlign: 'center', padding: '4rem' }}>
      <h2>Producto no encontrado</h2>
      <Link to="/productos" className="btn" style={{ marginTop: '1rem' }}>Regresar a productos</Link>
    </div>
  );

  const handleAddToCart = () => {
    addToCart(product, 1);
    navigate('/carrito');
  };

  return (
    <div className="product-detail">
      <div className="detail-img-wrapper">
        <img src={product.image} alt={product.name} className="detail-img" />
      </div>
      <div className="detail-info">
        <h1 className="detail-title">{product.name}</h1>
        <p className="detail-price">${product.price.toFixed(2)}</p>
        <p className="detail-desc">{product.description}</p>
        
        <button className="btn add-to-cart-btn" onClick={handleAddToCart}>
          Añadir al carrito
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
