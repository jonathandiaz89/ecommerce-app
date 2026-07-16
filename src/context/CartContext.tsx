import React, { createContext, useContext } from 'react';
import type { Product, Cart } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from './AuthContext';
import { products as initialProducts } from '../data/products';

interface CartContextType {
  products: Product[];
  cart: Cart;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string | number) => void;
  updateQuantity: (productId: string | number, quantity: number) => void;
  clearCart: () => void;
  confirmPurchase: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const initialProductImages = new Set(initialProducts.map(product => product.image));

const isValidProductList = (value: unknown): value is Product[] => {
  return Array.isArray(value) && value.every(item =>
    item &&
    typeof item.id !== 'undefined' &&
    typeof item.name === 'string' &&
    typeof item.category === 'string' &&
    typeof item.price === 'number' &&
    typeof item.stock === 'number' &&
    typeof item.description === 'string' &&
    typeof item.image === 'string' &&
    initialProductImages.has(item.image)
  );
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, checkBirthday } = useAuth();
  
  // Inicializar productos en localStorage si no existen
  const [products, setProducts] = useLocalStorage<Product[]>('products', initialProducts, isValidProductList);
  const [cart, setCart] = useLocalStorage<Cart>('cart', { items: [], total: 0 });

  const addToCart = (product: Product, quantity: number = 1) => {
    if (!user) {
      alert('Debes iniciar sesión para agregar productos al carrito');
      return;
    }

    if (product.stock < quantity) {
      alert('No hay suficiente stock disponible');
      return;
    }

    setCart(prev => {
      const existingItem = prev.items.find(item => item.productId === product.id);
      
      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > product.stock) {
          alert('No hay suficiente stock disponible');
          return prev;
        }
        
        const updatedItems = prev.items.map(item =>
          item.productId === product.id
            ? { ...item, quantity: newQuantity }
            : item
        );
        return { ...prev, items: updatedItems };
      } else {
        return {
          ...prev,
          items: [...prev.items, { productId: product.id, quantity, product }]
        };
      }
    });
  };

  const removeFromCart = (productId: string | number) => {
    setCart(prev => ({
      ...prev,
      items: prev.items.filter(item => item.productId !== productId)
    }));
  };

  const updateQuantity = (productId: string | number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart(prev => {
      const item = prev.items.find(item => item.productId === productId);
      if (!item) return prev;
      
      if (quantity > item.product.stock) {
        alert('No hay suficiente stock disponible');
        return prev;
      }

      return {
        ...prev,
        items: prev.items.map(item =>
          item.productId === productId
            ? { ...item, quantity }
            : item
        )
      };
    });
  };

  const clearCart = () => {
    // Restaurar stock de productos en el carrito
    const updatedProducts = products.map(p => {
      const cartItem = cart.items.find(item => item.productId === p.id);
      if (cartItem) {
        return { ...p, stock: p.stock + cartItem.quantity };
      }
      return p;
    });
    setProducts(updatedProducts);
    setCart({ items: [], total: 0 });
  };

  const confirmPurchase = () => {
    if (cart.items.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    // Verificar stock actualizado
    for (const item of cart.items) {
      const currentProduct = products.find(p => p.id === item.productId);
      if (!currentProduct) {
        alert(`Producto ${item.product.name} no disponible`);
        return;
      }
      if (currentProduct.stock < item.quantity) {
        alert(`No hay suficiente stock para ${item.product.name}`);
        return;
      }
    }

    // Descontar stock
    const updatedProducts = products.map(p => {
      const cartItem = cart.items.find(item => item.productId === p.id);
      if (cartItem) {
        return { ...p, stock: p.stock - cartItem.quantity };
      }
      return p;
    });
    setProducts(updatedProducts);

    // Vaciar carrito
    setCart({ items: [], total: 0 });
    alert('¡Compra realizada con éxito!');
  };

  const getTotal = (): number => {
    let total = cart.items.reduce((sum, item) => 
      sum + (item.product.offerPrice || item.product.price) * item.quantity, 0
    );
    
    // Descuento de cumpleaños (10%)
    if (user && checkBirthday(user.birthDate)) {
      total = total * 0.9;
    }
    
    return total;
  };

  const getItemCount = (): number => {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      products,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      confirmPurchase,
      getTotal,
      getItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};