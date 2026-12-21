import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = useCallback((product) => {
    setItems((list) => {
      const found = list.find((i) => i.id === product.id);
      if (found) return list.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...list, { id: product.id, name: product.name, price: Number(product.price), qty: 1 }];
    });
  }, []);

  const setQty = useCallback((id, qty) => {
    setItems((list) =>
      qty <= 0 ? list.filter((i) => i.id !== id) : list.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      addItem,
      setQty,
      clear,
      subtotal: items.reduce((sum, i) => sum + i.price * i.qty, 0),
    }),
    [items, addItem, setQty, clear]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
