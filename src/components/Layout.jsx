import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import NavBar from './NavBar';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="app-container">
      <header className="header">
        <Header />
        <NavBar />
      </header>
      
      <main className="main-content">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
};

export default Layout;
