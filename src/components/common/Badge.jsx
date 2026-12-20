import React from 'react';
import { Tag, Heart, Repeat } from 'lucide-react';

export function TransactionBadge({ type, exchangeTarget }) {
  if (type === 'exchange') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
        <Repeat className="w-3.5 h-3.5 text-emerald-600 animate-spin-slow" />
        <span>Exchange</span>
      </span>
    );
  }

  if (type === 'donate') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-100 text-teal-800 border border-teal-300 shadow-2xs">
        <Heart className="w-3.5 h-3.5 text-teal-600 fill-teal-600/20" />
        <span>Free / Donate</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
      <Tag className="w-3.5 h-3.5 text-slate-500" />
      <span>For Sale</span>
    </span>
  );
}

export function ConditionBadge({ condition }) {
  const getStyle = () => {
    switch (condition?.toLowerCase()) {
      case 'like new':
      case 'new':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'good':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'fair':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${getStyle()}`}>
      {condition}
    </span>
  );
}
