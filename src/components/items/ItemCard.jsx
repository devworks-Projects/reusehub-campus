import React from 'react';
import { TransactionBadge, ConditionBadge } from '../common/Badge';
import { Eye, MapPin, Repeat, UserCheck } from 'lucide-react';
import { Button } from '../common/Button';

export function ItemCard({ item, onViewDetails }) {
  const isDonate = item.transactionType === 'donate';
  const isExchange = item.transactionType === 'exchange';

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1">
      {/* Thumbnail & Badges */}
      <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2 z-10">
          <TransactionBadge type={item.transactionType} />
        </div>
        
        <div className="absolute top-3 right-3 z-10">
          <ConditionBadge condition={item.condition} />
        </div>

        {/* Location Tag Overlay */}
        <div className="absolute bottom-3 left-3 right-3 bg-slate-900/75 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs text-white flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
          <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">{item.location}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Date */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100/80">
              {item.category}
            </span>
            <span>{item.postedDate}</span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2 group-hover:text-emerald-700 transition-colors mb-2">
            {item.title}
          </h3>

          {/* Exchange Target Notice if Exchange */}
          {isExchange && item.exchangeTarget && (
            <div className="my-2.5 p-2 rounded-xl bg-emerald-50/80 border border-emerald-200/70 text-xs text-emerald-900 flex items-start gap-1.5">
              <Repeat className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <div className="line-clamp-1">
                <span className="font-semibold text-emerald-800">Wants to swap for:</span> {item.exchangeTarget}
              </div>
            </div>
          )}
        </div>

        {/* Footer info & CTA */}
        <div className="pt-4 border-t border-slate-100 mt-3 flex items-center justify-between gap-3">
          {/* Price / Free Display */}
          <div>
            {isDonate ? (
              <div className="text-emerald-600 font-extrabold text-lg flex items-center gap-1">
                FREE
              </div>
            ) : isExchange ? (
              <div className="text-slate-900 font-bold text-base flex flex-col">
                <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider">Exchange</span>
                <span className="text-slate-800 text-sm font-extrabold">${item.price} <span className="text-xs font-normal text-slate-500">val</span></span>
              </div>
            ) : (
              <div className="text-slate-900 font-extrabold text-xl">
                ${item.price}
              </div>
            )}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(item)}
            className="group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all"
            icon={Eye}
          >
            Details
          </Button>
        </div>
      </div>
    </div>
  );
}
