import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const PartnerBadges = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-white border-y border-gray-100 flex flex-col items-center justify-center text-black">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        
        {/* --- TITLE LINE --- */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 mb-4">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-gray-600">
            Official Recognition
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-3">
          Certified <span className="text-blue-600">Partners</span>
        </h2>
        
        <p className="text-sm md:text-base text-gray-500 max-w-lg mx-auto mb-12">
          Recognized by the world's leading advertising platforms for performance & digital growth.
        </p>

        {/* --- 2 BADGE CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          
          {/* Google Partner Card */}
          <div className="group relative bg-slate-50/60 hover:bg-white rounded-3xl p-8 md:p-10 border border-gray-200/80 shadow-xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer">
            <div className="h-24 md:h-32 flex items-center justify-center mb-6">
              <img
                src="/images/google-partner-logo-png_seeklogo-338099.png"
                alt="Google Partner"
                className="max-h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-gray-200/60 w-full justify-center">
              <FiCheckCircle className="text-blue-600 text-lg" />
              <span className="font-bold text-base md:text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                Google Partner
              </span>
            </div>
          </div>

          {/* Meta Business Partner Card */}
          <div className="group relative bg-slate-50/60 hover:bg-white rounded-3xl p-8 md:p-10 border border-gray-200/80 shadow-xs hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer">
            <div className="h-24 md:h-32 flex items-center justify-center mb-6">
              <img
                src="/images/meta-business-partner-logo-png_seeklogo-466474.png"
                alt="Meta Business Partner"
                className="max-h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-gray-200/60 w-full justify-center">
              <FiCheckCircle className="text-blue-600 text-lg" />
              <span className="font-bold text-base md:text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                Meta Business Partner
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PartnerBadges;

