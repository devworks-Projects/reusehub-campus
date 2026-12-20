import React from 'react';
import { Repeat, Heart, ShieldCheck, Mail, MapPin, ExternalLink } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';

export function Footer({ onCategorySelect }) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
                <Repeat className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                ReUse<span className="text-emerald-400">Hub</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The premier campus-only resource exchange platform. Empowering students to buy, donate, and exchange textbooks, electronics, and lab equipment sustainably.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-900/60 p-2.5 rounded-xl w-fit">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Campus Verified Student Exchange Network</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#hero" className="hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#marketplace" className="hover:text-emerald-400 transition-colors">Browse Marketplace</a></li>
              <li><a href="#exchange-highlight" className="hover:text-emerald-400 transition-colors">Exchange Feature</a></li>
              <li><a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How It Works</a></li>
              <li><a href="#categories" className="hover:text-emerald-400 transition-colors">Categories</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Popular Categories</h4>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 5).map(cat => (
                <li key={cat.id}>
                  <a
                    href="#marketplace"
                    onClick={() => onCategorySelect && onCategorySelect(cat.id)}
                    className="hover:text-emerald-400 transition-colors flex items-center justify-between"
                  >
                    <span>{cat.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Campus Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Campus Idea Lab</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Idea Lab & Innovation Hub, Student Center Rm 302</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="mailto:support@reusehub-campus.edu" className="hover:text-emerald-400 transition-colors">
                  support@reusehub-campus.edu
                </a>
              </div>
              <div className="pt-2">
                <span className="inline-block px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs font-mono">
                  v1.0 • Built for College Lab
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} ReUseHub Campus Resource Exchange Platform. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            Designed for <span className="text-emerald-400 font-semibold px-1">Campus Sustainability</span> & Resource Sharing
          </div>
        </div>
      </div>
    </footer>
  );
}
