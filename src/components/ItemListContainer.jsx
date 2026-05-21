import React, { useState, useEffect } from 'react';
import Item from './Item';

const ItemListContainer = ({ title = "Our Products" }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/products.json')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Cargando productos...</div>;
  }

  return (
    <div className="item-list-container">
      <h2 className="section-title">{title}</h2>
      <div className="products-grid">
        {products.map((product) => (
          <Item key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ItemListContainer;
