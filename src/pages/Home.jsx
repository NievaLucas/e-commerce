import React from 'react';
import ItemListContainer from '../components/ItemListContainer';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <section className="hero">
        <h1 className="text-gradient">Bienvenido a LkStore</h1>
        <p>Aqui encontraras los mejores productos premium del momento, al mejor precio.</p>
        <Link to="/productos" className="btn">Comprar</Link>
      </section>
      
      <ItemListContainer title="Productos" />
    </>
  );
};

export default Home;
