
import React from 'react';
import { AppRoute } from '../types';

interface NavbarProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, setRoute }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={() => setRoute(AppRoute.HOME)}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
              <i className="fas fa-magic"></i>
            </div>
            <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              ProSnap AI
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => setRoute(AppRoute.HOME)}
              className={`${currentRoute === AppRoute.HOME ? 'text-indigo-600' : 'text-slate-600'} hover:text-indigo-600 font-medium transition-colors`}
            >
              Home
            </button>
            <button 
              onClick={() => setRoute(AppRoute.EDITOR)}
              className={`${currentRoute === AppRoute.EDITOR ? 'text-indigo-600' : 'text-slate-600'} hover:text-indigo-600 font-medium transition-colors`}
            >
              Editor
            </button>
            <button 
              onClick={() => setRoute(AppRoute.REVIEWS)}
              className={`${currentRoute === AppRoute.REVIEWS ? 'text-indigo-600' : 'text-slate-600'} hover:text-indigo-600 font-medium transition-colors`}
            >
              Reviews
            </button>
            <button 
              onClick={() => setRoute(AppRoute.CONTACT)}
              className={`${currentRoute === AppRoute.CONTACT ? 'text-indigo-600' : 'text-slate-600'} hover:text-indigo-600 font-medium transition-colors`}
            >
              Contact
            </button>
          </div>

          <div className="flex items-center">
            <button 
              onClick={() => setRoute(AppRoute.EDITOR)}
              className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md active:scale-95"
            >
              Start Editing
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
