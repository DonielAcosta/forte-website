import { X, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useMemo } from 'react';

const currency = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

const Cart = () => {
  const {
    items,
    isOpen,
    setIsOpen,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalPrice
  } = useCart();

  const total = useMemo(() => getTotalPrice(), [getTotalPrice]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-[10000]"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-[10001] flex flex-col animate-slide-in-right transform transition-transform duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ShoppingCart className="w-6 h-6" />
            <h2 className="text-xl font-bold">Carrito de compras</h2>
            <span className="bg-white text-blue-600 px-2 py-1 rounded-full text-sm font-semibold">
              {items.length}
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-blue-200 transition-colors p-2"
            aria-label="Cerrar carrito"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart className="w-16 h-16 text-slate-300 mb-4" />
              <p className="text-slate-500 text-lg">Tu carrito está vacío</p>
              <p className="text-slate-400 text-sm mt-2">Agrega productos para continuar</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-50 rounded-lg p-4 border border-slate-200"
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <img
                      src={item.image}
                      alt={item.model}
                      className="w-16 h-16 object-contain rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 truncate">{item.model}</h3>
                      <p className="text-sm text-slate-500">{item.volume}</p>
                      <div
                        className="flex items-center space-x-2 mt-1"
                      >
                        <div
                          className="w-4 h-4 rounded-full border border-slate-300"
                          style={{ backgroundColor: item.selectedColor }}
                          title={`Color: ${item.selectedColor}`}
                        />
                        <span className="text-xs text-slate-600">Color seleccionado</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 hover:bg-slate-200 transition-colors"
                        aria-label="Reducir cantidad"
                      >
                        <span className="text-slate-600">−</span>
                      </button>
                      <span className="w-12 text-center font-semibold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded border border-slate-300 hover:bg-slate-200 transition-colors"
                        aria-label="Aumentar cantidad"
                      >
                        <span className="text-slate-600">+</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="font-bold text-slate-900">
                        {currency.format(item.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 p-1"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-slate-500">
                    {currency.format(item.price)} c/u
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Total */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 p-6 bg-slate-50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold text-slate-700">Total:</span>
              <span className="text-2xl font-bold text-forte-primary-700">
                {currency.format(total)}
              </span>
            </div>
            <div className="space-y-2">
              <button
                onClick={clearCart}
                className="w-full py-2 px-4 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-medium"
              >
                Vaciar carrito
              </button>
              <button
                className="w-full py-3 px-4 bg-forte-primary-600 hover:bg-forte-primary-700 text-white rounded-lg font-semibold transition-colors"
                onClick={() => {
                  // Aquí puedes agregar la lógica para proceder al checkout
                  alert('Funcionalidad de checkout en desarrollo');
                }}
              >
                Proceder al pago
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
