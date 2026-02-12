
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Award, MessageSquare, Globe, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Factory } from '../types';
import { getWhatsAppLink } from '../constants';

const Factories: React.FC = () => {
  const [factories, setFactories] = useState<Factory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFactories = async () => {
      const { data } = await supabase.from('factories').select('*');
      if (data) setFactories(data);
      setLoading(false);
    };
    fetchFactories();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Verified Manufacturers</h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          Connect directly with factory owners and technical teams. Every listed factory has undergone a rigorous inspection of their production lines and quality control processes.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse bg-slate-100 h-80 rounded-2xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {factories.map((factory) => (
            <div key={factory.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all group">
              <div className="h-40 bg-slate-100 relative">
                 <img src={`https://picsum.photos/seed/${factory.id}/600/300`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                 <h3 className="absolute bottom-4 left-6 text-white text-2xl font-black">{factory.name}</h3>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center gap-1 text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded shadow">
                    <CheckCircle className="w-3 h-3" /> VERIFIED
                  </span>
                  {factory.patent_owner && (
                    <span className="flex items-center gap-1 text-[10px] font-bold bg-yellow-500 text-black px-2 py-0.5 rounded shadow">
                      <Award className="w-3 h-3" /> PATENT OWNER
                    </span>
                  )}
                </div>

                <div className="space-y-2 mb-6 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{factory.city}, {factory.country}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-slate-400" />
                    <span>Direct Factory Contact</span>
                  </div>
                </div>

                <p className="text-sm text-slate-500 line-clamp-3 mb-6 flex-1 leading-relaxed">
                  {factory.description || 'Verified manufacturer specializing in professional CCTV solutions and smart security systems with international certifications.'}
                </p>

                <div className="flex gap-2">
                  <Link
                    to={`/products?factory_id=${factory.id}`}
                    className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-center text-sm font-bold hover:bg-blue-800 transition-colors"
                  >
                    View Products
                  </Link>
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all"
                  >
                    <MessageSquare className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Factories;
