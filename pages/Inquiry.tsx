
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Send, CheckCircle2, Building, MessageSquare } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';

const Inquiry: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const productId = searchParams.get('product_id');

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    country: 'Nigeria',
    whatsapp: '',
    email: '',
    quantity: '',
    budget: '',
    message: ''
  });

  useEffect(() => {
    if (productId) {
      const fetchProduct = async () => {
        const { data } = await supabase.from('products').select('*').eq('id', productId).single();
        if (data) setProduct(data);
      };
      fetchProduct();
    }
  }, [productId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('leads').insert([{
      ...formData,
      product_id: productId || null
    }]);

    if (!error) {
      setSubmitted(true);
      // Optional: Trigger Resend email via Edge Function
      // await fetch('/api/notify-admin', { method: 'POST', body: JSON.stringify({ ...formData, product_name: product?.name }) });
    } else {
      alert('Error submitting inquiry. Please try again or contact us via WhatsApp.');
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4">Request Received!</h2>
        <p className="text-lg text-slate-600 mb-10">
          Thanks! We've received your inquiry. A PANWEI sourcing expert will reply on WhatsApp within 24 hours.
        </p>
        <button
          onClick={() => navigate('/products')}
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-700 transition-colors"
        >
          Browse More Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Side Info */}
        <div className="bg-blue-800 text-white p-10 md:w-1/3">
          <h2 className="text-2xl font-bold mb-6">Bulk Sourcing Request</h2>
          <p className="text-blue-100 mb-8 text-sm">
            Fill out this form to get factory-direct pricing for large volumes.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <Building className="w-5 h-5 text-yellow-400 mt-1" />
              <div>
                <p className="font-bold text-sm">Direct Quotes</p>
                <p className="text-xs text-blue-200">Receive prices directly from verified manufacturers.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-yellow-400 mt-1" />
              <div>
                <p className="font-bold text-sm">Priority Support</p>
                <p className="text-xs text-blue-200">Expert procurement advice via WhatsApp.</p>
              </div>
            </div>
          </div>

          {product && (
            <div className="mt-12 pt-8 border-t border-blue-700">
              <p className="text-xs text-blue-200 uppercase font-bold mb-2">Inquiring About:</p>
              <p className="font-bold text-lg leading-snug">{product.name}</p>
            </div>
          )}
        </div>

        {/* Form Side */}
        <form onSubmit={handleSubmit} className="p-10 flex-1 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500">Full Name *</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500">Country</label>
              <input
                readOnly
                type="text"
                value={formData.country}
                className="w-full p-3 bg-slate-100 border border-slate-200 rounded-xl outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500">WhatsApp Number *</label>
              <input
                required
                type="tel"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="+234..."
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500">Email (Optional)</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500">Estimated Quantity</label>
              <input
                type="text"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. 500 units"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500">Estimated Budget ($)</label>
              <input
                type="text"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. $5,000"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500">Detailed Message *</label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              placeholder="Tell us about your project or specific product requirements..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-blue-700 disabled:opacity-50 shadow-xl transition-all"
          >
            {loading ? 'Submitting...' : (
              <>
                <Send className="w-5 h-5" />
                Submit Sourcing Inquiry
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Inquiry;
