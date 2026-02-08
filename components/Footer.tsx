
import React from 'react';
import { AppRoute } from '../types';

export const Footer: React.FC<{ setRoute: (r: AppRoute) => void }> = ({ setRoute }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white">
                <i className="fas fa-magic text-sm"></i>
              </div>
              <span className="ml-2 text-xl font-bold text-white">ProSnap AI</span>
            </div>
            <p className="text-slate-400 max-w-sm">
              The ultimate AI-powered studio for e-commerce entrepreneurs. 
              Clean, professional, and beautiful product photos in seconds.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setRoute(AppRoute.EDITOR)} className="hover:text-indigo-400 transition-colors">Background Remover</button></li>
              <li><button onClick={() => setRoute(AppRoute.EDITOR)} className="hover:text-indigo-400 transition-colors">Cleanup Tool</button></li>
              <li><button onClick={() => setRoute(AppRoute.EDITOR)} className="hover:text-indigo-400 transition-colors">AI Retouching</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setRoute(AppRoute.HOME)} className="hover:text-indigo-400 transition-colors">About Us</button></li>
              <li><button onClick={() => setRoute(AppRoute.REVIEWS)} className="hover:text-indigo-400 transition-colors">Testimonials</button></li>
              <li><button onClick={() => setRoute(AppRoute.CONTACT)} className="hover:text-indigo-400 transition-colors">Contact Support</button></li>
              <li><button onClick={() => setRoute(AppRoute.PRIVACY)} className="hover:text-indigo-400 transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => setRoute(AppRoute.TERMS)} className="hover:text-indigo-400 transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; 2024 ProSnap AI. All rights reserved. High-quality AI content approved for AdSense.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-twitter text-lg"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-instagram text-lg"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-linkedin text-lg"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
