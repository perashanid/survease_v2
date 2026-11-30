import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.81a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white dark:bg-[#09090b] border-t border-zinc-200 dark:border-zinc-800/80 mt-auto transition-colors">
      {/* Full-bleed Container Spanning the Entire Page Width */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-16 md:py-20">
        
        {/* Top Section: Multi-Column Navigation & Social Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 lg:gap-12 mb-16 md:mb-24">
          
          {/* Column 1: Product */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/create" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Study Creator
                </Link>
              </li>
              <li>
                <Link to="/surveys" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Peer Exchange
                </Link>
              </li>
              <li>
                <Link to="/surveys/boosted" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Boosted Queue
                </Link>
              </li>
              <li>
                <span className="text-zinc-800 dark:text-zinc-200 block">
                  Quality Guardrails
                </span>
              </li>
              <li>
                <Link to="/analytics" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Live Analytics
                </Link>
              </li>
              <li>
                <span className="text-zinc-800 dark:text-zinc-200 block">
                  Data Portability
                </span>
              </li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/surveys" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Academic Research
                </Link>
              </li>
              <li>
                <Link to="/surveys" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Student Theses
                </Link>
              </li>
              <li>
                <Link to="/surveys" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Product Teams
                </Link>
              </li>
              <li>
                <Link to="/surveys" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Market Validation
                </Link>
              </li>
              <li>
                <Link to="/surveys" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Social Sciences
                </Link>
              </li>
              <li>
                <Link to="/surveys" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Early-Stage Makers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/surveys" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Research Feed
                </Link>
              </li>
              <li>
                <span className="text-zinc-800 dark:text-zinc-200 block">
                  Methodology
                </span>
              </li>
              <li>
                <Link to="/points" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Reciprocal Protocol
                </Link>
              </li>
              <li>
                <span className="text-zinc-800 dark:text-zinc-200 block">
                  Documentation
                </span>
              </li>
              <li>
                <span className="text-zinc-800 dark:text-zinc-200 block">
                  Speed Filters
                </span>
              </li>
              <li>
                <span className="text-zinc-800 dark:text-zinc-200 block">
                  Community Rules
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Company & Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  About SurvEase
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Data Ethics
                </Link>
              </li>
              <li>
                <Link to="/points" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Points System
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <h5 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider mb-1.5">
                Contact
              </h5>
              <Link to="/contact" className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                support@survease.io
              </Link>
            </div>
          </div>

          {/* Column 5: Follow Us */}
          <div className="col-span-2 sm:col-span-1 space-y-4">
            <h4 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider">
              Follow Us
            </h4>
            <div className="flex items-center gap-4 text-zinc-800 dark:text-zinc-200">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <XIcon />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section: Logo on Left + Copyright/Legal on Right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-10 border-t border-zinc-200/90 dark:border-zinc-800">
          
          {/* Bottom Left: Just the logo mark */}
          <Link to="/" className="inline-block group" aria-label="SurvEase Home">
            <img
              src={logo}
              alt="SurvEase"
              className="h-14 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>

          {/* Bottom Right: Copyright & Legal Bar */}
          <div className="text-left sm:text-right space-y-2 text-xs text-zinc-500 dark:text-zinc-400 font-normal">
            <p>SurvEase © {new Date().getFullYear()}</p>
            <div className="flex flex-wrap items-center sm:justify-end gap-x-3.5 gap-y-1 text-zinc-400 dark:text-zinc-500">
              <Link to="/privacy" className="hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors">
                Terms
              </Link>
              <span>·</span>
              <Link to="/privacy" className="hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors">
                Privacy
              </Link>
              <span>·</span>
              <Link to="/privacy" className="hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors">
                Data Ethics
              </Link>
              <span>·</span>
              <Link to="/contact" className="hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors">
                Trust & Safety
              </Link>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
