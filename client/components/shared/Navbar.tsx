import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useNotifications } from '../../contexts/NotificationContext';
import AuthModal from '../auth/AuthModal';
import PointsBadge from '../reciprocal/PointsBadge';
import { 
  Sun, 
  Moon, 
  Monitor, 
  Menu, 
  X, 
  Plus, 
  BarChart2, 
  Compass, 
  Zap, 
  Bell, 
  User, 
  LogOut,
  Mail,
  Shield
} from 'lucide-react';
import logo from '../../assets/logo.png';

export const Navbar: React.FC = () => {
  const { logout, isAuthenticated, user } = useAuth();
  const { themeMode, setThemeMode } = useTheme();
  const { unreadCount } = useNotifications();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot-password'>('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleAuthClick = (mode: 'login' | 'register' | 'forgot-password') => {
    setAuthMode(mode);
    setShowAuthModal(true);
    setMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const cycleTheme = () => {
    if (themeMode === 'light') setThemeMode('dark');
    else if (themeMode === 'dark') setThemeMode('system');
    else setThemeMode('light');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          {/* Logo & Brand (Clean, high contrast, no gradient text) */}
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logo} alt="SurvEase" className="w-7 h-7 object-contain rounded" />
            <span className="font-heading font-bold text-base tracking-tight text-zinc-900 dark:text-white">
              SurvEase
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/surveys"
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                isActive('/surveys')
                  ? 'text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Public Surveys
            </Link>

            <Link
              to="/surveys/boosted"
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                isActive('/surveys/boosted')
                  ? 'text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Boosted Queue
            </Link>

            {isAuthenticated && (
              <>
                <Link
                  to="/dashboard"
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                    isActive('/dashboard')
                      ? 'text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  My Surveys
                </Link>

                <Link
                  to="/analytics"
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                    isActive('/analytics')
                      ? 'text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  Analytics
                </Link>
              </>
            )}
          </nav>

          {/* Right Action Icons & Auth */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={cycleTheme}
              className="p-1.5 rounded text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title={`Theme: ${themeMode}`}
              aria-label="Toggle theme"
            >
              {themeMode === 'light' && <Sun className="w-4 h-4" />}
              {themeMode === 'dark' && <Moon className="w-4 h-4 text-zinc-300" />}
              {themeMode === 'system' && <Monitor className="w-4 h-4" />}
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-2.5">
                <PointsBadge />

                {/* Notifications Link */}
                <Link
                  to="/notifications"
                  className="relative p-1.5 rounded text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 flex items-center justify-center min-w-[14px] h-[14px] px-1 text-[9px] font-bold text-white bg-rose-600 rounded-full">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </Link>

                {/* Create Survey Action */}
                <Link
                  to="/create"
                  className="btn-primary !px-3 !py-1.5 !text-xs"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  <span>New Survey</span>
                </Link>

                {/* User Menu Trigger */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="w-7 h-7 rounded border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 flex items-center justify-center font-bold text-xs uppercase"
                  >
                    {user?.firstName?.[0] || user?.email?.[0] || 'U'}
                  </button>

                  {userDropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-lg py-1 z-50 text-xs"
                      onMouseLeave={() => setUserDropdownOpen(false)}
                    >
                      <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800">
                        <p className="text-[11px] text-zinc-400">Signed in</p>
                        <p className="font-semibold text-zinc-800 dark:text-zinc-100 truncate">{user?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                      >
                        <User className="w-3.5 h-3.5" />
                        <span>Profile Settings</span>
                      </Link>
                      <Link
                        to="/points"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                      >
                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                        <span>Points Dashboard</span>
                      </Link>
                      <div className="border-t border-zinc-100 dark:border-zinc-800 my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-left"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleAuthClick('login')}
                  className="px-3 py-1.5 rounded text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
                >
                  Log in
                </button>
                <button
                  onClick={() => handleAuthClick('register')}
                  className="btn-primary !px-3 !py-1.5 !text-xs"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={cycleTheme}
              className="p-1.5 text-zinc-500"
              aria-label="Toggle theme"
            >
              {themeMode === 'light' && <Sun className="w-4 h-4" />}
              {themeMode === 'dark' && <Moon className="w-4 h-4 text-zinc-300" />}
              {themeMode === 'system' && <Monitor className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-zinc-700 dark:text-zinc-300"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-4 space-y-2 text-xs">
            <Link
              to="/surveys"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-zinc-700 dark:text-zinc-200"
            >
              Public Surveys
            </Link>
            <Link
              to="/surveys/boosted"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-zinc-700 dark:text-zinc-200"
            >
              Boosted Queue
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-zinc-700 dark:text-zinc-200 font-semibold"
                >
                  My Surveys
                </Link>
                <Link
                  to="/create"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-zinc-700 dark:text-zinc-200"
                >
                  Create Survey
                </Link>
                <Link
                  to="/analytics"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-zinc-700 dark:text-zinc-200"
                >
                  Analytics
                </Link>
                <Link
                  to="/points"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-zinc-700 dark:text-zinc-200"
                >
                  Points & Boosts
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full py-2 text-rose-600 text-left"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => handleAuthClick('login')}
                  className="btn-secondary w-full"
                >
                  Log in
                </button>
                <button
                  onClick={() => handleAuthClick('register')}
                  className="btn-primary w-full"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSwitchMode={(mode) => setAuthMode(mode)}
        />
      )}
    </>
  );
};

export default Navbar;
