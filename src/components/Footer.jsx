import React from 'react';

const Footer = () => {
  const team = [
    { name: "Candela Morales", role: "Programadora Frontend", initial: "C" },
    { name: "Erik Sahuanay", role: "Diseñador UI/UX", initial: "E" },
    { name: "Kalen Galarza", role: "Ingeniero Backend", initial: "K" }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>LkStore</h3>
          <p>Esta es nuestra plataforma diseñada y creada con React, esperamos que tenga una gran experiencia.</p>
        </div>
        
        <div className="creators-section">
          <h4>Nuestro equipo</h4>
          <div className="creators-grid">
            {team.map((member, index) => (
              <div key={index} className="creator-card">
                <div className="creator-avatar">{member.initial}</div>
                <div className="creator-name">{member.name}</div>
                <div className="creator-role">{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} LkStore. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
