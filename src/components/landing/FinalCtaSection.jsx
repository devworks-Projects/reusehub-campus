import React from 'react';
import { Button } from '../common/Button';
import { PlusCircle, ArrowRight, Leaf, ShieldCheck, Repeat } from 'lucide-react';

export function FinalCtaSection({ onOpenListItem, onExploreMarketplace }) {
  return (
    <section className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-xl">
          
          {/* Eco Pattern Circles Overlay */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-200 border border-white/20 text-xs font-semibold">
              <Leaf className="w-3.5 h-3.5 text-emerald-300" />
              <span>Campus Sustainability Action</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Have Unused Textbooks or Gear Sitting in Your Dorm?
            </h2>

            <p className="text-emerald-100 text-base sm:text-lg leading-relaxed max-w-2xl">
              Turn your old course materials, calculators, and gadgets into useful resources for fellow students. List an item in under 2 minutes!
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={onOpenListItem}
                icon={PlusCircle}
                className="bg-white text-slate-900 hover:bg-slate-100 border-white font-extrabold shadow-lg"
              >
                List Your First Item
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={onExploreMarketplace}
                icon={ArrowRight}
                className="bg-emerald-900/50 text-white border-white/30 hover:bg-emerald-900/80"
              >
                Browse Marketplace
              </Button>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-emerald-200">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>Verified .edu Emails Only</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Repeat className="w-4 h-4 text-emerald-300" />
                <span>Zero Listing Fees</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-emerald-300" />
                <span>Reduce Campus E-Waste</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
