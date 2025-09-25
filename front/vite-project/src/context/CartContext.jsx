import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add product to cart (increment quantity if already exists)
  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + quantity } : p
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  // Decrease quantity (remove one at a time)
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((p) =>
          p.id === id ? { ...p, quantity: p.quantity - 1 } : p
        )
        .filter((p) => p.quantity > 0) // remove if reaches 0
    );
  };

  // Remove a product completely
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  // Clear the entire cart
  const clearCart = () => setCart([]);

  // Buy Now: replaces cart with only this product
  const buyNow = (product) => {
    setCart([{ ...product, quantity: 1 }]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        decreaseQuantity, // ✅ added
        removeFromCart,
        clearCart,
        buyNow,
        setCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
