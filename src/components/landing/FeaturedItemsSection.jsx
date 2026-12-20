import React, { useState, useMemo } from 'react';
import { ItemCard } from '../items/ItemCard';
import { Button } from '../common/Button';
import { CATEGORIES } from '../../data/mockData';
import { Search, Filter, Repeat, Tag, Heart, Sparkles, X, PlusCircle } from 'lucide-react';

export function FeaturedItemsSection({
  items,
  activeCategory,
  onSelectCategory,
  onViewDetails,
  onOpenListItem
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [transactionFilter, setTransactionFilter] = useState('all'); // 'all', 'exchange', 'sell', 'donate'

  // Filter items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category filter
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) {
        return false;
      }
      // Transaction type filter
      if (transactionFilter !== 'all' && item.transactionType !== transactionFilter) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesTarget = item.exchangeTarget ? item.exchangeTarget.toLowerCase().includes(query) : false;
        if (!matchesTitle && !matchesCategory && !matchesDesc && !matchesTarget) {
          return false;
        }
      }
      return true;
    });
  }, [items, activeCategory, transactionFilter, searchQuery]);

  return (
    <section id="marketplace" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Active Campus Marketplace
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Featured Campus Resources
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Real-time student listings available for immediate pickup at university landmarks.
          </p>
        </div>

        {/* Search & Filters Toolbar */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80 mb-10 shadow-xs space-y-4">
          
          {/* Top Bar: Search Input */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by title (e.g., DBMS, Calculator, Lab Coat, Arduino)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-white rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm text-slate-900 shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <Button variant="secondary" size="md" onClick={onOpenListItem} icon={PlusCircle} className="w-full sm:w-auto shrink-0">
              List Item
            </Button>
          </div>

          {/* Bottom Bar: Transaction Type Pills & Category Select */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/70">
            
            {/* Transaction Type Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none w-full sm:w-auto">
              <span className="text-xs font-bold text-slate-500 mr-1 hidden sm:inline">Type:</span>
              
              <button
                onClick={() => setTransactionFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  transactionFilter === 'all'
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-white text-slate-600 hover:bg-slate-200/60 border border-slate-200'
                }`}
              >
                All Items
              </button>

              <button
                onClick={() => setTransactionFilter('exchange')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  transactionFilter === 'exchange'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-white text-emerald-800 hover:bg-emerald-50 border border-emerald-200'
                }`}
              >
                <Repeat className="w-3.5 h-3.5" />
                <span>Exchange Only</span>
              </button>

              <button
                onClick={() => setTransactionFilter('donate')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  transactionFilter === 'donate'
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'bg-white text-teal-800 hover:bg-teal-50 border border-teal-200'
                }`}
              >
                <Heart className="w-3.5 h-3.5" />
                <span>Free / Donate</span>
              </button>

              <button
                onClick={() => setTransactionFilter('sell')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  transactionFilter === 'sell'
                    ? 'bg-slate-800 text-white shadow-2xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                <span>For Sale</span>
              </button>
            </div>

            {/* Category Filter Dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-xs font-bold text-slate-500">Category:</span>
              <select
                value={activeCategory}
                onChange={(e) => onSelectCategory(e.target.value)}
                className="px-3 py-1.5 bg-white rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500 shadow-2xs"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

          </div>

        </div>

        {/* Results Info Bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6 px-1">
          <span>Showing <strong className="text-slate-900">{filteredItems.length}</strong> items</span>
          {(activeCategory !== 'all' || transactionFilter !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                onSelectCategory('all');
                setTransactionFilter('all');
                setSearchQuery('');
              }}
              className="text-emerald-700 hover:underline font-semibold"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Marketplace Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center mx-auto text-slate-500">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800">No items match your active filters</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search query, selecting another category, or list your own item!
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                onSelectCategory('all');
                setTransactionFilter('all');
                setSearchQuery('');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

      </div>
    </section>
  );
}
