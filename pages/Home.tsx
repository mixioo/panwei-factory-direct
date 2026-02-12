
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowRight, CheckCircle, Award, ShieldCheck } from 'lucide-react';
import { CATEGORIES, getWhatsAppLink } from '../constants';
import { supabase } from '../lib/supabase';
import { Factory } from '../types';

const Home: React.FC = () => {
  const [topFactories, setTopFactories] = useState<Factory[]>([]);

  useEffect(() => {
    const fetchTopFactories = async () => {
      const { data } = await supabase
        .from('factories')
        .select('*')
        .limit(3);
      if (data) setTopFactories(data);
    };
    fetchTopFactories();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://picsum.photos/1200/800?grayscale')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            PANWEI Factory <span className="text-yellow-400">Direct</span> for Nigeria
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10">
            Buy Premium CCTV & Solar Security Cameras Direct from Verified Global Factories. No Middlemen. No Fake Products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl hover:scale-105"
            >
              <MessageSquare className="w-6 h-6" />
              Chat on WhatsApp
            </a>
            <Link
              to="/products"
              className="bg-white hover:bg-slate-100 text-blue-900 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl"
            >
              Browse Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Top Categories */}
      <section className="py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Top Categories</h2>
            <p className="text-slate-600">Sourced for the unique needs of the Nigerian market.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {cat.icon}
              </div>
              <span className="font-bold text-slate-800">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Verified Factories Highlight */}
      <section className="bg-slate-100 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Verified Factories</h2>
              <p className="text-slate-600">Rigorous audit by PANWEI team to ensure quality & reliability.</p>
            </div>
            <Link to="/factories" className="text-blue-700 font-bold flex items-center gap-2 hover:underline">
              See All Factories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topFactories.length > 0 ? (
              topFactories.map((factory) => (
                <div key={factory.id} className="bg-white rounded-2xl overflow-hidden shadow-md group">
                  <div className="h-48 bg-slate-200 relative">
                    <img
                      src={`https://picsum.photos/seed/${factory.id}/600/400`}
                      alt={factory.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {factory.verified && (
                        <div className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 shadow-md">
                          <CheckCircle className="w-3 h-3" /> VERIFIED
                        </div>
                      )}
                      {factory.patent_owner && (
                        <div className="bg-yellow-500 text-black text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 shadow-md">
                          <Award className="w-3 h-3" /> PATENT OWNER
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">{factory.name}</h3>
                    <p className="text-slate-500 text-sm mb-4">{factory.city}, {factory.country}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {factory.tags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-full">{tag}</span>
                      ))}
                    </div>
                    <Link
                      to={`/products?factory_id=${factory.id}`}
                      className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-center block hover:bg-blue-800 transition-colors"
                    >
                      View Factory Products
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              // Skeletal loading or placeholder
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="animate-pulse bg-white rounded-2xl h-[400px]"></div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* PANWEI Official Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto rounded-3xl bg-blue-600 text-white p-10 md:p-16 flex flex-col md:flex-row items-center gap-12 shadow-2xl">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck className="w-10 h-10 text-yellow-400" />
              <span className="text-2xl font-black uppercase tracking-widest">PANWEI Official</span>
            </div>
            <h2 className="text-4xl font-extrabold mb-6">Optimized for Nigeria. Guaranteed by Us.</h2>
            <p className="text-lg text-blue-100 mb-10 leading-relaxed">
              Our official range features curated high-performance security hardware specifically adapted to Nigerian climate and power conditions. Tested, certified, and ready for local distribution.
            </p>
            <Link
              to="/panwei"
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 px-10 py-4 rounded-full font-bold text-xl inline-flex items-center gap-2 shadow-lg transition-transform active:scale-95"
            >
              Explore Official Store
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="hidden md:block flex-1">
            <img
              src="https://picsum.photos/seed/panweipro/600/600"
              alt="PANWEI Official"
              className="rounded-2xl border-4 border-blue-400 shadow-2xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
