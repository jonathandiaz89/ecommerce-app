import React from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/helpers';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    confirmPurchase,
    getTotal 
  } = useCart();
  const { isAuthenticated, user, checkBirthday } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="page-container">
        <div className="cart-empty">
          <h2>🔒 Inicia Sesión para Ver tu Carrito</h2>
          <p>Debes iniciar sesión para ver y realizar compras</p>
          <Link to="/login" className="btn-primary">Iniciar Sesión</Link>
        </div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="page-container">
        <div className="cart-empty">
          <h2>🛒 Tu Carrito está Vacío</h2>
          <p>Explora nuestro catálogo y agrega productos</p>
          <Link to="/catalog" className="btn-primary">Ver Catálogo</Link>
        </div>
      </div>
    );
  }

  const total = getTotal();
  const isBirthdayToday = user && checkBirthday(user.birthDate);

  return (
    <div className="page-container">
      <h1 className="page-title">Carrito de Compras</h1>

      {isBirthdayToday && (
        <div className="birthday-banner">
          🎉 ¡Feliz Cumpleaños! Tienes un 10% de descuento en tu compra
        </div>
      )}

      <div className="cart-container">
        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.productId} className="cart-item">
              <img src={item.product.image} alt={item.product.name} />
              
              <div className="cart-item-info">
                <h3>{item.product.name}</h3>
                <p className="cart-item-price">
                  {formatPrice(item.product.offerPrice || item.product.price)}
                </p>
                
                <div className="cart-item-controls">
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="quantity-btn"
                    disabled={item.quantity >= item.product.stock}
                  >
                    +
                  </button>
                  
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="btn-remove"
                  >
                    Eliminar
                  </button>
                </div>
                
                <p className="item-subtotal">
                  Subtotal: {formatPrice((item.product.offerPrice || item.product.price) * item.quantity)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Resumen</h2>
          
          <div className="summary-details">
            <p>Total Productos: {cart.items.reduce((sum, i) => sum + i.quantity, 0)}</p>
            <p className="summary-total">
              Total a Pagar: {formatPrice(total)}
            </p>
            {isBirthdayToday && (
              <p className="discount-text">🎂 Descuento de cumpleaños aplicado</p>
            )}
          </div>

          <div className="cart-actions">
            <button onClick={confirmPurchase} className="btn-primary">
              Confirmar Compra
            </button>
            <button onClick={clearCart} className="btn-secondary">
              Vaciar Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;