import { useState, useEffect } from 'react';

const CART_STORAGE_KEY = 'shoppingCart';

export const useCartStorage = (initialCart = []) => {
  const [cart, setCart] = useState(() => {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      return storedCart ? JSON.parse(storedCart) : initialCart;
  });

  useEffect(() => {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]); 

  return [cart, setCart];
};