import React, { createContext, useContext, useState, useCallback } from 'react';

// Carrinho compartilhado entre as telas.
// Cada linha do carrinho é { product, quantity }.
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  // Se o produto já está no carrinho, soma 1; senão, cria uma nova linha
  const addItem = useCallback((product) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.product.id === product.id);
      if (exists) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  // Diminui 1; quando chega em 0, o item sai do carrinho
  const decreaseItem = useCallback((id) => {
    setItems((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.product.id !== id));
  }, []);

  // Depois da compra, tira do carrinho somente as quantidades que foram compradas
  const removePurchased = useCallback((purchased) => {
    setItems((prev) =>
      prev
        .map((i) => {
          const bought = purchased.find((p) => p.product.id === i.product.id);
          return bought ? { ...i, quantity: i.quantity - bought.quantity } : i;
        })
        .filter((i) => i.quantity > 0)
    );
  }, []);

  // Valores calculados a partir da lista (não precisam de outro useState)
  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        decreaseItem,
        removeItem,
        removePurchased,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
