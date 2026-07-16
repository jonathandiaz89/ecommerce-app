import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../types';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const { products, addToCart } = useCart();

  useEffect(() => {
    // Buscar producto por ID
    const found = products.find(p => p.id === Number(id));
    setProduct(found);
  }, [id, products]);

  if (!product) {
    return (
      <div className="page-container">
        <div className="not-found">
          <h2>Producto no encontrado</h2>
          <Link to="/catalog" className="btn-primary">Volver al Catálogo</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          
          <p className="product-description">{product.description}</p>

          <div className="product-price">
            {product.offerPrice ? (
              <>
                <span className="original-price">{formatPrice(product.price)}</span>
                <span className="offer-price">{formatPrice(product.offerPrice)}</span>
                <span className="discount-badge">
                  {Math.round((1 - product.offerPrice / product.price) * 100)}% OFF
                </span>
              </>
            ) : (
              <span className="price">{formatPrice(product.price)}</span>
            )}
          </div>

          <p className="product-stock">
            Stock disponible: {product.stock} unidades
          </p>

          <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="btn-primary btn-large"
          >
            {product.stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
          </button>

          <Link to="/catalog" className="btn-secondary">
            ← Volver al Catálogo
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;