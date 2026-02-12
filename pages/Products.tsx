
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, Search, MessageSquare, Info } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product, Factory } from '../types';
import { CATEGORIES, getWhatsAppLink } from '../constants';

const Products: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState(searchParams.get('category') || 'All');
  const [isPanweiOnly, setIsPanweiOnly] = useState(searchParams.get('is_panwei') === 'true');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      let query = supabase.from('products').select('*, factory:factories(*)');

      if (filterCategory !== 'All') {
        query = query.eq('category', filterCategory);
      }
      if (isPanweiOnly) {
        query = query.eq('is_panwei', true);
      }

      const factoryId = searchParams.get('factory_id');
      if (factoryId) {
        query = query.eq('factory_id', factoryId);
      }

      const { data, error } = await query;
      if (data) setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, [filterCategory, isPanweiOnly, searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-blue-600" />
                Filters
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Category</label>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl cursor-pointer hover:bg-blue-100 transition-colors"
                  onClick={() => setIsPanweiOnly(!isPanweiOnly)}>
                  <div className={`w-10 h-6 rounded-full relative transition-colors ${isPanweiOnly ? 'bg-blue-600' : 'bg-slate-300'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isPanweiOnly ? 'left-5' : 'left-1'}`}></div>
                  </div>
                  <span className="text-sm font-bold text-blue-800">PANWEI Official Only</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-lg">
              <h4 className="font-bold mb-2">Need Bulk Help?</h4>
              <p className="text-xs text-slate-400 mb-4">Talk to our professional procurement team for custom orders.</p>
              <Link to="/inquiry" className="block w-full text-center py-2 bg-yellow-400 text-slate-900 rounded-lg font-bold text-sm">
                Send RFQ
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Product Grid */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <h1 className="text-3xl font-extrabold text-slate-900">
              {isPanweiOnly ? 'PANWEI Official Products' : 'All Products'}
              <span className="ml-2 text-slate-400 text-lg font-normal">({products.length})</span>
            </h1>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse bg-slate-100 rounded-2xl h-[450px]"></div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                  <Link to={`/products/${p.id}`} className="block relative aspect-square bg-slate-50 overflow-hidden">
                    <img
                      src={p.images?.[0] || `https://picsum.photos/seed/${p.id}/500/500`}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {p.is_panwei && (
                      <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg">
                        PANWEI OFFICIAL
                      </div>
                    )}
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center gap-1 mb-2">
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">{p.category}</span>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase">MOQ: {p.moq || 'N/A'}</span>
                    </div>
                    <Link to={`/products/${p.id}`} className="block text-lg font-bold text-slate-900 mb-1 hover:text-blue-600 transition-colors line-clamp-1">
                      {p.name}
                    </Link>
                    <p className="text-blue-700 font-black text-lg mb-4">{p.price_range || '$--.--'}</p>

                    <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-50">
                      <a
                        href={getWhatsAppLink({ name: p.name, moq: p.moq, price: p.price_range })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-green-600 text-white py-2.5 rounded-xl text-center text-sm font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                        WhatsApp
                      </a>
                      <Link
                        to={`/products/${p.id}`}
                        className="p-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors"
                        title="View Details"
                      >
                        <Info className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-slate-500">Try adjusting your filters or search criteria.</p>
              <button
                onClick={() => { setFilterCategory('All'); setIsPanweiOnly(false); }}
                className="mt-6 text-blue-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
