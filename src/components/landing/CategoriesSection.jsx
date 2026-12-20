import React from 'react';
import { CATEGORIES } from '../../data/mockData';
import {
  BookOpen,
  Calculator,
  Cpu,
  FlaskConical,
  ShoppingBag,
  Shirt,
  Armchair,
  Layers,
  ArrowRight
} from 'lucide-react';

const categoryIconMap = {
  BookOpen,
  Calculator,
  Cpu,
  FlaskConical,
  ShoppingBag,
  Shirt,
  Armchair,
  Layers
};

export function CategoriesSection({ activeCategory, onSelectCategory }) {
  return (
    <section id="categories" className="py-20 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200">
              Campus Inventory
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Browse by Resource Category
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Find exactly what you need for your courses, labs, and dorm rooms.
            </p>
          </div>

          {activeCategory !== 'all' && (
            <button
              onClick={() => onSelectCategory('all')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline self-start md:self-auto"
            >
              Clear Category Filter
            </button>
          )}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => {
            const IconComponent = categoryIconMap[cat.icon] || Layers;
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.id);
                  const el = document.getElementById('marketplace');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 group flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md ring-2 ring-emerald-500/50 scale-[1.02]'
                    : 'bg-white text-slate-900 border-slate-200/80 hover:border-emerald-300 hover:shadow-md hover:-translate-y-1'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : `${cat.color} group-hover:bg-emerald-600 group-hover:text-white`
                    }`}>
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {cat.count}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold mb-1 ${isSelected ? 'text-white' : 'text-slate-900 group-hover:text-emerald-700'}`}>
                    {cat.name}
                  </h3>
                  <p className={`text-xs line-clamp-2 leading-relaxed ${isSelected ? 'text-emerald-100' : 'text-slate-500'}`}>
                    {cat.description}
                  </p>
                </div>

                <div className={`pt-4 mt-3 border-t text-xs font-semibold flex items-center justify-between ${
                  isSelected ? 'border-emerald-600 text-emerald-100' : 'border-slate-100 text-emerald-700'
                }`}>
                  <span>Browse Category</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
