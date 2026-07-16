import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/products/ProductCard';
import { useCart } from '../../context/CartContext';

const Home: React.FC = () => {
  const { products } = useCart();
  // Productos destacados (primeros 3)
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="page-container">
      {/* Hero / Banner */}
      <section className="hero">
        <div className="hero-content">
          <h1>Bienvenido a GameStore</h1>
          <p>Los mejores videojuegos y consolas al mejor precio</p>
          <Link to="/catalog" className="hero-btn">
            Ver Catálogo
          </Link>
        </div>
      </section>

      {/* Quiénes Somos */}
      <section className="about-section">
        <h2>¿Quiénes Somos?</h2>
        <p>
          GameStore es tu tienda de confianza para todo lo relacionado con 
          videojuegos. Ofrecemos consolas, juegos, accesorios y más, 
          con los mejores precios del mercado y atención personalizada.
        </p>
      </section>

      {/* Productos Destacados */}
      <section className="featured-section">
        <h2>Productos Destacados</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;