import React, { useState } from 'react';
import { Button } from '../common/Button';
import { Repeat, Menu, X, PlusCircle, Search, Sparkles, UserCheck } from 'lucide-react';

export function Navbar({ onOpenListItem, onOpenAuth, currentUser, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Marketplace', href: '#marketplace' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Categories', href: '#categories' },
    { label: 'Exchange Feature', href: '#exchange-highlight' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
            <Repeat className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <div className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
              ReUse<span className="text-emerald-600">Hub</span>
              <span className="text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                Campus
              </span>
            </div>
            <div className="text-[11px] text-slate-400 font-medium tracking-wide">
              Smart Resource Exchange
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-emerald-700 transition-colors py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            icon={PlusCircle}
            onClick={onOpenListItem}
            className="font-semibold"
          >
            List an Item
          </Button>

          {currentUser ? (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1 bg-slate-100 px-2.5 py-1.5 rounded-xl">
                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                {currentUser.name.split(' ')[0]}
              </span>
              <button
                onClick={onLogout}
                className="text-xs text-slate-500 hover:text-rose-600 font-medium px-1.5 py-1"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOpenAuth('login')}
              >
                Login
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => onOpenAuth('signup')}
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>

        {/* Mobile menu toggle button */}
        <div className="flex sm:hidden items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={onOpenListItem}
            className="px-2.5 text-xs"
          >
            + List
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-700 hover:text-emerald-600 py-2 px-3 rounded-lg hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Button
              variant="primary"
              size="md"
              icon={PlusCircle}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenListItem();
              }}
              className="w-full"
            >
              List an Item
            </Button>

            {!currentUser && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('login');
                  }}
                >
                  Login
                </Button>
                <Button
                  variant="dark"
                  size="sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('signup');
                  }}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
