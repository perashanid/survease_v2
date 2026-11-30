import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-zinc-100 dark:border-zinc-800/80 text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <img src={logo} alt="SurvEase" className="w-5 h-5 object-contain" />
            <span className="font-heading font-bold text-sm text-zinc-900 dark:text-white">
              SurvEase
            </span>
            <span className="text-zinc-300 dark:text-zinc-700">|</span>
            <span>Reciprocal Research Protocol</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/surveys" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Public Directory
            </Link>
            <Link to="/surveys/boosted" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Boosted Queue
            </Link>
            <Link to="/points" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Points Mechanism
            </Link>
            <Link to="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Contact
            </Link>
            <Link to="/privacy" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Privacy & Data Ethics
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-2">
          <p>© {new Date().getFullYear()} SurvEase. Authentic peer research data.</p>
          <p className="font-mono text-[11px]">System Status: Operational</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
