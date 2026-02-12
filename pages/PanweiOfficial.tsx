
import React from 'react';
import Products from './Products';
import { ShieldCheck } from 'lucide-react';

const PanweiOfficial: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-700 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-12 h-12 text-yellow-400" />
              <h1 className="text-4xl font-black uppercase tracking-tighter">PANWEI OFFICIAL</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-2xl leading-relaxed">
              Premium hardware optimized for the Nigerian market. Our "Official" range represents the pinnacle of reliability, specifically modified for local power grids and climate conditions.
            </p>
          </div>
          <div className="hidden lg:block">
             <div className="bg-blue-800 p-6 rounded-2xl border border-blue-600 shadow-xl">
               <ul className="space-y-3">
                 <li className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="w-4 h-4 text-green-400"/> Local Warranty Support</li>
                 <li className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="w-4 h-4 text-green-400"/> High Temperature Tested</li>
                 <li className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="w-4 h-4 text-green-400"/> Optimized Software Firmware</li>
               </ul>
             </div>
          </div>
        </div>
      </section>
      {/* We reuse the Products component but logically it's filtered to is_panwei */}
      <div className="bg-slate-50 pt-10">
        <Products />
      </div>
    </div>
  );
};

export default PanweiOfficial;
