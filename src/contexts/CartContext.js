import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'forte-cart';

// Función para generar ID consistente
const getItemId = (model, selectedColor) => `${model}-${selectedColor}`;

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Cargar carrito desde localStorage al iniciar
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error loading cart from localStorage:', error);
    }
    return [];
  });

  const [isOpen, setIsOpen] = useState(false);

  // Guardar en localStorage cuando cambien los items
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error saving cart to localStorage:', error);
    }
  }, [items]);

  // Función para obtener un item del carrito por model y color
  const getCartItem = useCallback(
    (model, selectedColor) => {
      return items.find(
        item => item.model === model && item.selectedColor === selectedColor
      );
    },
    [items]
  );

  const addItem = useCallback(
    (product, quantity = 1, selectedColor = '#2563eb', updateMode = false) => {
      setItems(prev => {
        const itemId = getItemId(product.model, selectedColor);
        const existingIndex = prev.findIndex(
          item =>
            item.model === product.model && item.selectedColor === selectedColor
        );

        if (existingIndex >= 0) {
          const updated = [...prev];
          // Si updateMode es true, reemplaza la cantidad; si no, suma
          updated[existingIndex].quantity = updateMode
            ? quantity
            : updated[existingIndex].quantity + quantity;
          return updated;
        }

        return [
          ...prev,
          {
            ...product,
            quantity,
            selectedColor,
            id: itemId,
          },
        ];
      });
      setIsOpen(true);
    },
    []
  );

  const removeItem = useCallback(id => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateQuantity = useCallback(
    (id, quantity) => {
      if (quantity <= 0) {
        removeItem(id);
        return;
      }
      setItems(prev =>
        prev.map(item => (item.id === id ? { ...item, quantity } : item))
      );
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getTotalItems = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const getTotalPrice = useCallback(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const value = {
    items,
    isOpen,
    setIsOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
    getCartItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
