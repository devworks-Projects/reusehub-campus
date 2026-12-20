import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/landing/HeroSection';
import { ValuePropsSection } from '../components/landing/ValuePropsSection';
import { CategoriesSection } from '../components/landing/CategoriesSection';
import { FeaturedItemsSection } from '../components/landing/FeaturedItemsSection';
import { ExchangeHighlightSection } from '../components/landing/ExchangeHighlightSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { FinalCtaSection } from '../components/landing/FinalCtaSection';

import { ItemDetailModal } from '../components/items/ItemDetailModal';
import { ListItemModal } from '../components/items/ListItemModal';
import { AuthModal } from '../components/auth/AuthModal';

import { MOCK_ITEMS } from '../data/mockData';
import { CheckCircle2, MessageSquare, Repeat } from 'lucide-react';

export function LandingPage() {
  const [items, setItems] = useState(MOCK_ITEMS);
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Modals state
  const [selectedItemForDetail, setSelectedItemForDetail] = useState(null);
  const [listItemModalOpen, setListItemModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleAddItem = (newItem) => {
    setItems([newItem, ...items]);
    showToast(`"${newItem.title}" has been successfully listed on ReUseHub!`);
  };

  const handleExploreMarketplace = () => {
    const el = document.getElementById('marketplace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenAuth = (mode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleContactSeller = (item, actionType) => {
    setSelectedItemForDetail(null);
    showToast(`Request sent to ${item.seller.name} for "${item.title}". Check your campus messaging inbox!`);
  };

  const handleOpenExchangeFromDetail = (item) => {
    setSelectedItemForDetail(null);
    setListItemModalOpen(true);
    showToast(`Propose your item exchange for "${item.title}".`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in slide-in-from-bottom duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage.msg}</span>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        onOpenListItem={() => setListItemModalOpen(true)}
        onOpenAuth={handleOpenAuth}
        currentUser={currentUser}
        onLogout={() => {
          setCurrentUser(null);
          showToast('Logged out of campus account.');
        }}
      />

      {/* Main Page Sections */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <HeroSection
          onExploreMarketplace={handleExploreMarketplace}
          onOpenListItem={() => setListItemModalOpen(true)}
        />

        {/* Value Propositions / Trust Section */}
        <ValuePropsSection />

        {/* Categories Section */}
        <CategoriesSection
          activeCategory={activeCategory}
          onSelectCategory={(catId) => setActiveCategory(catId)}
        />

        {/* Featured Items Marketplace Section */}
        <FeaturedItemsSection
          items={items}
          activeCategory={activeCategory}
          onSelectCategory={(catId) => setActiveCategory(catId)}
          onViewDetails={(item) => setSelectedItemForDetail(item)}
          onOpenListItem={() => setListItemModalOpen(true)}
        />

        {/* Key Differentiator: Exchange Highlight Section */}
        <ExchangeHighlightSection
          onOpenListItem={() => setListItemModalOpen(true)}
          onOpenExchangeModal={() => setListItemModalOpen(true)}
        />

        {/* How It Works Section */}
        <HowItWorksSection />

        {/* Final Call To Action */}
        <FinalCtaSection
          onOpenListItem={() => setListItemModalOpen(true)}
          onExploreMarketplace={handleExploreMarketplace}
        />

      </main>

      {/* Footer */}
      <Footer onCategorySelect={(catId) => setActiveCategory(catId)} />

      {/* Item Detail Modal */}
      <ItemDetailModal
        item={selectedItemForDetail}
        isOpen={Boolean(selectedItemForDetail)}
        onClose={() => setSelectedItemForDetail(null)}
        onOpenExchange={handleOpenExchangeFromDetail}
        onContactSeller={handleContactSeller}
      />

      {/* List Item Form Modal */}
      <ListItemModal
        isOpen={listItemModalOpen}
        onClose={() => setListItemModalOpen(false)}
        onAddItem={handleAddItem}
      />

      {/* Auth Login / Signup Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultMode={authMode}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Logged in as ${user.email}`);
        }}
      />

    </div>
  );
}
