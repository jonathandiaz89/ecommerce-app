import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} className="product-image" />
        </Link>
      </div>
      
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        
        <div className="product-price">
          {product.offerPrice ? (
            <>
              <span className="original-price">{formatPrice(product.price)}</span>
              <span className="offer-price">{formatPrice(product.offerPrice)}</span>
            </>
          ) : (
            <span className="price">{formatPrice(product.price)}</span>
          )}
        </div>
        
        {product.stock === 0 ? (
          <div className="out-of-stock-label">Sin Stock</div>
        ) : (
          <p className="product-stock">Stock: {product.stock} unidades</p>
        )}
        
        <button
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
          className="btn-add-to-cart"
        >
          {product.stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;