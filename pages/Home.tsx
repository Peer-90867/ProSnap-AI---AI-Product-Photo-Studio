
import React from 'react';
import { AppRoute, Feature } from '../types';

const FEATURES: Feature[] = [
  {
    title: "Instant Background Removal",
    description: "Remove messy backgrounds with pixel-perfect precision using our advanced neural networks.",
    icon: "fa-scissors"
  },
  {
    title: "Object Cleanup",
    description: "Say goodbye to dust, scratches, or unwanted props. Just point and describe what to remove.",
    icon: "fa-broom"
  },
  {
    title: "Professional Retouching",
    description: "Enhance lighting, adjust colors, and add a professional studio polish with simple text commands.",
    icon: "fa-wand-sparkles"
  },
  {
    title: "Bulk Generation",
    description: "Consistent look and feel across your entire catalog. Maintain brand identity effortlessly.",
    icon: "fa-layer-group"
  }
];

export const Home: React.FC<{ setRoute: (r: AppRoute) => void }> = ({ setRoute }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
              Edit Photos by <span className="text-indigo-600 underline decoration-indigo-200 decoration-8 underline-offset-8">Talking</span> to AI
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Professional product photography is now as simple as typing. No Photoshop required. 
              Perfect for Shopify, Amazon, and Instagram sellers.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => setRoute(AppRoute.EDITOR)}
                className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all hover:-translate-y-1 active:scale-95"
              >
                Try the AI Editor
              </button>
              <button 
                onClick={() => setRoute(AppRoute.REVIEWS)}
                className="px-8 py-4 bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all"
              >
                See Examples
              </button>
            </div>
            
            <div className="mt-16 relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-25"></div>
              <img 
                src="https://picsum.photos/seed/editor/1200/600" 
                alt="AI Editor Preview" 
                className="relative rounded-2xl shadow-2xl border border-slate-100 object-cover w-full h-[300px] md:h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Powerful Features for Modern Sellers</h2>
            <p className="text-slate-600">Everything you need to make your products stand out in a crowded marketplace.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                  <i className={`fas ${feature.icon} text-xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Trusted by 50,000+ businesses worldwide</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            <i className="fab fa-shopify text-4xl"></i>
            <i className="fab fa-amazon text-4xl"></i>
            <i className="fab fa-etsy text-4xl"></i>
            <i className="fab fa-instagram text-4xl"></i>
            <i className="fab fa-facebook text-4xl"></i>
          </div>
        </div>
      </section>
    </div>
  );
};
