import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { CATEGORIES } from '../../data/mockData';
import { PlusCircle, Image as ImageIcon, Repeat, CheckCircle2, Tag, Heart } from 'lucide-react';

export function ListItemModal({ isOpen, onClose, onAddItem }) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'books',
    transactionType: 'exchange',
    price: 15,
    exchangeTarget: '',
    condition: 'Like New',
    location: 'Student Union / Library',
    description: '',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80'
  });

  const [submitted, setSubmitted] = useState(false);

  const sampleImages = [
    { label: 'Textbook', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80' },
    { label: 'Calculator', url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80' },
    { label: 'Electronics', url: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600&auto=format&fit=crop&q=80' },
    { label: 'Lab Gear', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80' },
    { label: 'Backpack', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const selectedCategoryObj = CATEGORIES.find(c => c.id === formData.category) || CATEGORIES[0];

    const newItem = {
      id: `item-${Date.now()}`,
      title: formData.title,
      category: selectedCategoryObj.name,
      categoryId: formData.category,
      condition: formData.condition,
      price: formData.transactionType === 'donate' ? 0 : Number(formData.price),
      transactionType: formData.transactionType,
      exchangeTarget: formData.transactionType === 'exchange' ? formData.exchangeTarget : null,
      seller: {
        name: 'You (Current Student)',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        major: 'Your Department',
        verifiedCampus: true,
        rating: 5.0,
        responseRate: 'Instant'
      },
      location: formData.location,
      image: formData.image,
      description: formData.description || 'Listed by student on campus.',
      postedDate: 'Just now',
      views: 1,
      featured: false
    };

    onAddItem(newItem);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        title: '',
        category: 'books',
        transactionType: 'exchange',
        price: 15,
        exchangeTarget: '',
        condition: 'Like New',
        location: 'Student Union / Library',
        description: '',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80'
      });
      onClose();
    }, 1500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="List an Item on ReUseHub" maxWidth="max-w-xl">
      {submitted ? (
        <div className="py-12 text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Item Listed Successfully!</h3>
          <p className="text-sm text-slate-600">Your listing is now live for fellow campus students to browse and exchange.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Item Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Database Systems 7th Ed Textbook"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm text-slate-900"
            />
          </div>

          {/* Category & Condition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm text-slate-900 bg-white"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Condition
              </label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm text-slate-900 bg-white"
              >
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>
          </div>

          {/* Transaction Type Radio Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Listing Purpose (What do you want?)
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, transactionType: 'exchange' })}
                className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  formData.transactionType === 'exchange'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500/20'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Repeat className="w-4 h-4 text-emerald-600" />
                <span>Exchange</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, transactionType: 'sell' })}
                className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  formData.transactionType === 'sell'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500/20'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Tag className="w-4 h-4 text-slate-600" />
                <span>Sell</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, transactionType: 'donate' })}
                className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  formData.transactionType === 'donate'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500/20'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Heart className="w-4 h-4 text-teal-600" />
                <span>Donate (Free)</span>
              </button>
            </div>
          </div>

          {/* Conditional Exchange / Price Fields */}
          {formData.transactionType === 'exchange' && (
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-3">
              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">
                  What item do you want in return? *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Python Programming Book or Graphing Calculator"
                  value={formData.exchangeTarget}
                  onChange={(e) => setFormData({ ...formData, exchangeTarget: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-emerald-300 focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider mb-1">
                  Estimated Value ($ USD)
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-emerald-300 text-sm bg-white"
                />
              </div>
            </div>
          )}

          {formData.transactionType === 'sell' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Selling Price ($ USD) *
              </label>
              <input
                type="number"
                min="1"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
          )}

          {/* Location */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Campus Meetup Location
            </label>
            <input
              type="text"
              placeholder="e.g., Main Library Entrance / Student Union Lobby"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Description / Details
            </label>
            <textarea
              rows={3}
              placeholder="Mention edition, course code, condition details..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 text-sm"
            />
          </div>

          {/* Quick Image Preset Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Select Sample Image (or paste URL)
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {sampleImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFormData({ ...formData, image: img.url })}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                    formData.image === img.url
                      ? 'bg-emerald-600 text-white border-emerald-600 font-bold'
                      : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {img.label}
                </button>
              ))}
            </div>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" icon={PlusCircle}>
              Publish Listing
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
