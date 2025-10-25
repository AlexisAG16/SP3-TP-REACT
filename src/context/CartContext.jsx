import React, { createContext, useContext } from 'react';
import { useCartStorage } from '../hooks/useCartStorage';
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext(); 
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useCartStorage([]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);

      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      } else {
        return [...prevCart, { 
            id: product.id,
            name: product.name,
            price: product.price,
            imagen: product.imagen,
            cantidad: 1 
        }];
      }
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    setCart(prevCart => {
      const quantity = Math.max(1, newQuantity); 

      return prevCart.map(item =>
        item.id === productId
          ? { ...item, cantidad: quantity }
          : item
      ).filter(item => item.cantidad > 0);
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.cantidad), 0).toFixed(2);
  
  const cartCount = cart.length;

  const contextValue = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    total,
    cartCount,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};