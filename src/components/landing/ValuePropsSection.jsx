import React from 'react';
import { TRUST_POINTS } from '../../data/mockData';
import { ShieldCheck, BadgePercent, Repeat, Leaf } from 'lucide-react';

const iconMap = {
  ShieldCheck: ShieldCheck,
  BadgePercent: BadgePercent,
  Repeat: Repeat,
  Leaf: Leaf
};

export function ValuePropsSection() {
  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full inline-block mb-3 border border-emerald-200">
            Why Choose ReUseHub
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Built for Students, Powered by Community
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST_POINTS.map((point, index) => {
            const IconComponent = iconMap[point.icon] || ShieldCheck;
            return (
              <div
                key={index}
                className="bg-slate-50/80 p-6 rounded-2xl border border-slate-200/80 hover:bg-white hover:shadow-md hover:border-emerald-200 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {point.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
