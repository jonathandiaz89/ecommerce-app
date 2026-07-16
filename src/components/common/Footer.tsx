import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>Jonathan Andres Diaz Bello</p>
        <p>jonathan.diaz47@inacapmail.cl</p>
        <p>© {new Date().getFullYear()} GameStore - Todos los derechos reservados</p>
      </div>
    </footer>
  );
};

export default Footer;