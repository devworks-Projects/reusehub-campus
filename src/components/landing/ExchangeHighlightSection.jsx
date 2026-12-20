import React, { useState } from 'react';
import { Button } from '../common/Button';
import { Repeat, ArrowRight, CheckCircle2, Sparkles, User, RefreshCw } from 'lucide-react';
import { EXCHANGE_EXAMPLE } from '../../data/mockData';

export function ExchangeHighlightSection({ onOpenListItem, onOpenExchangeModal }) {
  const [selectedMyItem, setSelectedMyItem] = useState('DBMS Textbook (7th Ed)');
  
  const myItemOptions = [
    { title: 'DBMS Textbook (7th Ed)', category: 'Books', target: 'Python Book' },
    { title: 'Scientific Calculator Casio', category: 'Calculators', target: 'Engineering Graphics Board' },
    { title: 'Arduino Starter Kit', category: 'Electronics', target: 'Raspberry Pi / Headphones' },
    { title: 'White Lab Coat (Medium)', category: 'Lab Gear', target: 'Chemistry Goggles & Gloves' }
  ];

  const currentOption = myItemOptions.find(o => o.title === selectedMyItem) || myItemOptions[0];

  return (
    <section id="exchange-highlight" className="py-20 bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white relative overflow-hidden">
      
      {/* Background Glow Overlay */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tagline Banner */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
            <Repeat className="w-4 h-4 text-emerald-400 animate-spin-slow" />
            <span>Key Differentiator</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            "{EXCHANGE_EXAMPLE.quote}"
          </h2>

          <p className="text-emerald-100/80 text-base max-w-2xl mx-auto">
            {EXCHANGE_EXAMPLE.description}
          </p>
        </div>

        {/* Interactive Visual Flow Diagram */}
        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl max-w-5xl mx-auto">
          
          <div className="text-center mb-8">
            <h3 className="text-lg font-bold text-emerald-300 uppercase tracking-wider text-xs">
              Interactive Exchange Flow
            </h3>
            <p className="text-xl font-extrabold text-white mt-1">
              Select an item you own to see how ReUseHub matches trades:
            </p>
          </div>

          {/* Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {myItemOptions.map((opt) => (
              <button
                key={opt.title}
                onClick={() => setSelectedMyItem(opt.title)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedMyItem === opt.title
                    ? 'bg-emerald-500 text-slate-950 shadow-md scale-105'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                {opt.title}
              </button>
            ))}
          </div>

          {/* Visual Step-by-Step Flow Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            {/* Step 1: Your Item */}
            <div className="bg-white/10 p-5 rounded-2xl border border-white/10 text-center space-y-3 relative group hover:border-emerald-400 transition-colors">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
                Step 1: Your Item
              </div>
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center mx-auto text-emerald-300">
                <User className="w-8 h-8" />
              </div>
              <div className="font-bold text-white text-base">{currentOption.title}</div>
              <div className="text-xs text-slate-300">Offered by you</div>
            </div>

            {/* Connector / Exchange Request */}
            <div className="text-center space-y-2 py-2">
              <div className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30 animate-bounce">
                <Repeat className="w-7 h-7" />
              </div>
              <div className="text-xs font-extrabold text-emerald-300 uppercase tracking-wider">
                Smart Match Algorithm
              </div>
              <div className="text-[11px] text-slate-400">
                Instant peer-to-peer connection
              </div>
            </div>

            {/* Step 2: Their Item */}
            <div className="bg-emerald-900/40 p-5 rounded-2xl border border-emerald-500/30 text-center space-y-3 relative group hover:border-emerald-300 transition-colors">
              <div className="text-xs font-bold text-emerald-300 uppercase tracking-widest">
                Step 2: Their Item
              </div>
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/30 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-200">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="font-bold text-white text-base">{currentOption.target}</div>
              <div className="text-xs text-emerald-200">Owned by matching peer</div>
            </div>

          </div>

          {/* Outcome Result Footer */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Result: Both students get the resources they need with $0 spent.</span>
            </div>

            <Button
              variant="primary"
              size="md"
              icon={Repeat}
              onClick={onOpenListItem}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
            >
              Try an Exchange Now
            </Button>
          </div>

        </div>

      </div>
    </section>
  );
}
