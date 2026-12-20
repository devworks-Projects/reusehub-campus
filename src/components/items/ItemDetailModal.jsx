import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { TransactionBadge, ConditionBadge } from '../common/Badge';
import { Button } from '../common/Button';
import { MapPin, User, ShieldCheck, Star, MessageSquare, Repeat, CheckCircle, ArrowRight, Heart } from 'lucide-react';

export function ItemDetailModal({ item, isOpen, onClose, onOpenExchange, onContactSeller }) {
  const [exchangeProposed, setExchangeProposed] = useState(false);
  const [offerText, setOfferText] = useState('');

  if (!item) return null;

  const isDonate = item.transactionType === 'donate';
  const isExchange = item.transactionType === 'exchange';

  const handleExchangeSubmit = (e) => {
    e.preventDefault();
    setExchangeProposed(true);
    setTimeout(() => {
      setExchangeProposed(false);
      onClose();
    }, 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Item Details" maxWidth="max-w-2xl">
      <div className="space-y-6">
        {/* Header Visual & Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image Container */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 aspect-4/3">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <TransactionBadge type={item.transactionType} />
            </div>
            <div className="absolute top-3 right-3">
              <ConditionBadge condition={item.condition} />
            </div>
          </div>

          {/* Core Specs */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-2">
                <span>{item.category}</span>
                <span>•</span>
                <span>{item.postedDate}</span>
              </div>

              <h2 className="text-xl font-bold text-slate-900 leading-tight mb-3">
                {item.title}
              </h2>

              <div className="flex items-baseline gap-2 mb-4">
                {isDonate ? (
                  <span className="text-2xl font-extrabold text-emerald-600">FREE</span>
                ) : isExchange ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-slate-900">${item.price}</span>
                    <span className="text-sm font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      Open for Exchange
                    </span>
                  </div>
                ) : (
                  <span className="text-2xl font-extrabold text-slate-900">${item.price}</span>
                )}
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 mb-4">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">{item.location}</span>
              </div>
            </div>

            {/* Seller Info Card */}
            <div className="bg-emerald-50/60 p-3.5 rounded-2xl border border-emerald-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={item.seller.avatar}
                  alt={item.seller.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-xs"
                />
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm">
                    {item.seller.name}
                    {item.seller.verifiedCampus && (
                      <ShieldCheck className="w-4 h-4 text-emerald-600 inline" title="Campus Verified Student" />
                    )}
                  </div>
                  <div className="text-xs text-slate-500">{item.seller.major}</div>
                </div>
              </div>

              <div className="text-right text-xs">
                <div className="flex items-center gap-1 font-semibold text-amber-600 justify-end">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {item.seller.rating}
                </div>
                <div className="text-slate-400 font-medium">Replies in {item.seller.responseRate}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Exchange Specific Section */}
        {isExchange && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950">
            <div className="flex items-center gap-2 font-bold text-sm text-emerald-900 mb-1">
              <Repeat className="w-4 h-4 text-emerald-700 animate-spin-slow" />
              <span>Exchange Requirement</span>
            </div>
            <p className="text-sm text-emerald-800">
              The owner is specifically looking for: <strong className="font-semibold text-emerald-950">{item.exchangeTarget || 'Equivalent academic resource'}</strong>
            </p>
          </div>
        )}

        {/* Item Description */}
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Item Description</h4>
          <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            {item.description}
          </p>
        </div>

        {/* Interactive Action Area */}
        {exchangeProposed ? (
          <div className="p-4 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <div className="font-bold text-sm">Exchange Request Sent!</div>
              <div className="text-xs text-emerald-800">We notified {item.seller.name}. Check your campus chat inbox shortly!</div>
            </div>
          </div>
        ) : (
          <div className="pt-2 flex flex-wrap sm:flex-nowrap items-center justify-end gap-3 border-t border-slate-100">
            <Button variant="outline" onClick={onClose} size="md">
              Close
            </Button>
            
            {isExchange ? (
              <Button
                variant="primary"
                size="md"
                icon={Repeat}
                onClick={() => onOpenExchange(item)}
              >
                Propose Item Exchange
              </Button>
            ) : isDonate ? (
              <Button
                variant="primary"
                size="md"
                icon={Heart}
                onClick={() => onContactSeller(item, 'Claim Donation')}
              >
                Claim Donated Item
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                icon={MessageSquare}
                onClick={() => onContactSeller(item, 'Buy Request')}
              >
                Chat with Seller (${item.price})
              </Button>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
