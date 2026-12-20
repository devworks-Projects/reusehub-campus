import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../../data/mockData';
import { Search, ArrowLeftRight, MessageSquare, CheckCircle2 } from 'lucide-react';

const iconMap = {
  Search,
  ArrowLeftRight,
  MessageSquare,
  CheckCircle2
};

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200">
            Simple 4-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            How ReUseHub Works
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Frictionless resource sharing designed for busy campus schedules.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {HOW_IT_WORKS_STEPS.map((stepItem, index) => {
            const IconComponent = iconMap[stepItem.icon] || Search;
            return (
              <div
                key={stepItem.step}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs relative flex flex-col justify-between group hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <div>
                  {/* Step Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-black text-emerald-600/30 group-hover:text-emerald-600 transition-colors">
                      {stepItem.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                    {stepItem.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                  <span>Step {index + 1} of 4</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
