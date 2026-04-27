import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Menu, X, MapPin, Hotel, BookOpen, Code, Map, Home } from 'lucide-react';
import SearchBar from './SearchBar';

const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/routes', label: 'Routes', icon: Map },
  { to: '/destinations', label: 'Destinations', icon: MapPin },
  { to: '/hotels', label: 'Hotels', icon: Hotel },
  { to: '/bookings', label: 'Book', icon: BookOpen },
  { to: '/dsa', label: 'DSA', icon: Code },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10"
      style={{ background: 'rgba(15,23,42,0.95)', backdropFilter: 'blur(20px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600
              flex items-center justify-center shadow-lg shadow-teal-500/30 group-hover:scale-105 transition-transform">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-white text-lg leading-none">RAVA</span>
              <span className="block text-xs text-teal-400 leading-none font-medium">Smart Travel Planner</span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium
                    transition-all duration-200
                    ${isActive
                      ? 'bg-teal-500/20 text-teal-400'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Search + mobile toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <SearchBar />
            </div>
            <button
              id="mobile-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <SearchBar />
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden pb-4 border-t border-white/10 pt-4 animate-fade-in">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-1
                    transition-all duration-200
                    ${isActive
                      ? 'bg-teal-500/20 text-teal-400'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
