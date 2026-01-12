import { Menu, X, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navigationItems } from '../constants';
import Logo from './Logo';
import { useCart } from '../contexts/CartContext';

const Navigation = ({ isMenuOpen, setIsMenuOpen, activeSection, scrollToSection }) => {
  const { getTotalItems, setIsOpen } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav className="bg-slate-900 text-white fixed w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Logo size="md" onClick={() => scrollToSection('inicio')} />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize hover:text-blue-400 transition-colors ${
                  activeSection === item ? 'text-blue-400 font-semibold' : ''
                }`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => setIsOpen(true)}
              className="relative inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-slate-700 transition-colors"
              aria-label="Abrir carrito de compras"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-forte-secondary-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>
            <Link
              to="/productos"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
            >
              Catálogo
            </Link>
            <Link
              to="/login"
              className="ml-4 inline-flex items-center px-4 py-2 rounded-lg bg-forte-secondary-600 hover:bg-forte-secondary-700 text-white font-medium transition-colors"
            >
              Ingresar
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          {navigationItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="block w-full text-left px-4 py-3 hover:bg-slate-700 capitalize"
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => {
              setIsMenuOpen(false);
              setIsOpen(true);
            }}
            className="block w-full text-left px-4 py-3 hover:bg-slate-700 flex items-center justify-between"
          >
            <span>Carrito</span>
            {totalItems > 0 && (
              <span className="bg-forte-secondary-500 text-white text-xs font-bold rounded-full px-2 py-1">
                {totalItems}
              </span>
            )}
          </button>
          <Link
            to="/productos"
            className="block w-full text-left px-4 py-3 hover:bg-slate-700"
            onClick={() => setIsMenuOpen(false)}
          >
            Catálogo
          </Link>
          <Link
            to="/login"
            className="block w-full text-left px-4 py-3 hover:bg-slate-700"
            onClick={() => setIsMenuOpen(false)}
          >
            Ingresar
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
