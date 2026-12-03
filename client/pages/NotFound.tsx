import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 text-center animate-fade-in">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-2xl">
        <span className="text-6xl font-black bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">
          404
        </span>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-2 mb-2">
          Page Not Found
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
          The survey or page you are searching for might have moved, been made private, or no longer exists.
        </p>

        <div className="flex gap-3 justify-center">
          <Link to="/" className="btn-primary px-4 py-2 text-xs font-semibold flex items-center gap-1.5">
            <Home className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Link>
          <Link to="/surveys" className="btn-secondary px-4 py-2 text-xs font-semibold flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Explore Surveys</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
