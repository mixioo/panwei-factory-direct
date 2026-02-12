
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MessageSquare, ShoppingCart, CheckCircle, FileText, PlayCircle, ArrowLeft, Shield } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';
import { getWhatsAppLink } from '../constants';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('products')
        .select('*, factory:factories(*)')
        .eq('id', id)
        .single();
      if (data) setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Loading details...</div>;
  if (!product) return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Product not found.</div>;

  const images = product.images?.length > 0 ? product.images : [
    `https://picsum.photos/seed/${product.id}/800/800`,
    `https://picsum.photos/seed/${product.id}-2/800/800`,
    `https://picsum.photos/seed/${product.id}-3/800/800`
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 mb-8 hover:text-blue-600">
        <ArrowLeft className="w-4 h-4" /> Back to listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images Column */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-sm relative">
            <img
              src={images[activeImage]}
              alt={product.name}
              className="w-full h-full object-contain p-4"
            />
            {product.is_panwei && (
              <div className="absolute top-6 left-6 bg-blue-600 text-white font-bold px-4 py-2 rounded-full shadow-xl">
                PANWEI OFFICIAL
              </div>
            )}
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`w-24 h-24 rounded-xl border-2 overflow-hidden flex-shrink-0 bg-white transition-all ${activeImage === idx ? 'border-blue-600 shadow-md scale-105' : 'border-transparent opacity-60'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Column */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-black uppercase text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{product.category}</span>
            <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full flex items-center gap-1">
              <Shield className="w-3 h-3" /> Factory Direct
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">{product.name}</h1>

          <div className="flex items-center gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex-1">
              <p className="text-xs text-slate-500 mb-1 font-bold uppercase">Target Price Range</p>
              <p className="text-3xl font-black text-blue-800">{product.price_range || 'Contact Us'}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex-1">
              <p className="text-xs text-slate-500 mb-1 font-bold uppercase">Min. Order (MOQ)</p>
              <p className="text-2xl font-bold text-slate-700">{product.moq || 'No MOQ'}</p>
            </div>
          </div>

          <div className="space-y-4 mb-10">
            <a
              href={getWhatsAppLink({ name: product.name, moq: product.moq, price: product.price_range })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all shadow-lg active:scale-95"
            >
              <MessageSquare className="w-6 h-6" />
              Chat on WhatsApp
            </a>
            <Link
              to={`/inquiry?product_id=${product.id}`}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-all"
            >
              <ShoppingCart className="w-6 h-6" />
              Send Bulk Inquiry
            </Link>
          </div>

          {/* Specs Table */}
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden mb-8">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100">
              <h3 className="font-bold flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                Technical Specifications
              </h3>
            </div>
            <div className="p-0">
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(product.specs || {}).map(([key, value], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="px-6 py-4 font-bold text-slate-600 w-1/3">{key}</td>
                      <td className="px-6 py-4 text-slate-800">{String(value)}</td>
                    </tr>
                  ))}
                  {(!product.specs || Object.keys(product.specs).length === 0) && (
                    <tr>
                      <td className="px-6 py-10 text-center text-slate-400 italic">Full specs sheet available upon inquiry.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Links Section */}
          <div className="flex flex-wrap gap-4">
            {product.factory?.video_url && (
              <a
                href={product.factory.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-red-100 transition-colors"
              >
                <PlayCircle className="w-4 h-4" /> Watch Factory Tour
              </a>
            )}
            {product.patent_files && product.patent_files.length > 0 && (
              <a
                href={product.patent_files[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full text-sm font-bold hover:bg-yellow-100 transition-colors"
              >
                <CheckCircle className="w-4 h-4" /> View Patent Docs
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
