import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { products } from '../constants';
import ProductModal from '../components/ProductModal';

const currency = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

const uniqueVolumes = Array.from(new Set(products.map(p => p.volume)));

const ProductsPage = () => {
  const [query, setQuery] = useState('');
  const [volume, setVolume] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(p => {
      const matchesQuery = !q || (
        p.model.toLowerCase().includes(q) ||
        p.volume.toLowerCase().includes(q) ||
        p.features.some(f => f.toLowerCase().includes(q))
      );
      const matchesVolume = !volume || p.volume === volume;
      return matchesQuery && matchesVolume;
    });
  }, [query, volume]);

  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <main className="pt-24 pb-20 bg-neutral-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Catálogo de productos</h1>
          <p className="text-neutral-600 mt-2">Explora, busca y filtra nuestros contenedores anti-fauna.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-forte p-4 md:p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por modelo, volumen o característica"
                className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-forte-secondary-500"
              />
            </div>
            <div>
              <select
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-forte-secondary-500"
              >
                <option value="">Todos los volúmenes</option>
                {uniqueVolumes.map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.model}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer"
              onClick={() => openModal(product)}
              onKeyDown={(e) => e.key === 'Enter' && openModal(product)}
              role="button"
              tabIndex={0}
              aria-label={`Ver ${product.model}`}
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-xl font-bold text-slate-900">{product.model}</div>
                    <div className="text-slate-500">{product.volume}</div>
                  </div>
                  <img src={product.image} alt={product.model} className="h-20 w-auto object-contain" />
                </div>
                <ul className="text-sm text-slate-700 space-y-2">
                  {product.features.slice(0,3).map(f => (
                    <li key={f} className="list-disc list-inside">{f}</li>
                  ))}
                </ul>
              </div>
              <div className="px-5 py-4 bg-slate-50 rounded-b-2xl flex items-center justify-between">
                <span className="text-forte-primary-700 font-bold">{currency.format(product.price)}</span>
                <span className="text-blue-600 font-medium">Ver detalles</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProductModal isOpen={isModalOpen} onClose={closeModal} product={selectedProduct} />
    </main>
  );
};

export default ProductsPage;
