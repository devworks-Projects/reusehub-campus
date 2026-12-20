import React from 'react';
import { Button } from '../common/Button';
import { ArrowRight, PlusCircle, Repeat, ShieldCheck, Sparkles, BookOpen, Heart, Tag, CheckCircle2 } from 'lucide-react';

export function HeroSection({ onExploreMarketplace, onOpenListItem }) {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-slate-50 to-white pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-100">
      
      {/* Background Decorative Eco Accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-200/80 text-xs font-semibold shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Campus-Only Student Resource Exchange</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Give Your Things a <br className="hidden sm:block" />
              <span className="text-emerald-600 underline decoration-emerald-300 decoration-wavy decoration-2">
                Second Life.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
              ReUseHub is your campus marketplace to <strong className="font-semibold text-slate-900">sell</strong> unused textbooks, <strong className="font-semibold text-slate-900">donate</strong> lab equipment, or <strong className="font-semibold text-emerald-700">exchange items directly</strong> with fellow students — no middleman, zero hassle.
            </p>

            {/* Key Differentiator Badge Pill */}
            <div className="p-3.5 rounded-2xl bg-white/80 backdrop-blur-xs border border-emerald-100 shadow-xs flex items-center gap-3 max-w-xl">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">
                <Repeat className="w-5 h-5 animate-spin-slow" />
              </div>
              <div className="text-xs text-slate-700">
                <strong className="text-slate-900 font-bold block text-sm">Key Differentiator: Swap & Exchange</strong>
                Trade a DBMS book for a Python guide or an Arduino kit for headphones directly with peers!
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap sm:flex-nowrap items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={onExploreMarketplace}
                icon={ArrowRight}
                className="w-full sm:w-auto shadow-emerald-600/20 shadow-lg"
              >
                Explore Marketplace
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={onOpenListItem}
                icon={PlusCircle}
                className="w-full sm:w-auto border-slate-300 hover:border-slate-400"
              >
                List an Item
              </Button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/80 max-w-lg">
              <div>
                <div className="text-2xl font-black text-slate-900">500+</div>
                <div className="text-xs text-slate-500 font-medium">Campus Items</div>
              </div>
              <div>
                <div className="text-2xl font-black text-emerald-600">$12k+</div>
                <div className="text-xs text-slate-500 font-medium">Student Savings</div>
              </div>
              <div>
                <div className="text-2xl font-black text-teal-600">100%</div>
                <div className="text-xs text-slate-500 font-medium">Verified .edu</div>
              </div>
            </div>

          </div>

          {/* Right Visual Column (Interactive Showcase Card Deck) */}
          <div className="lg:col-span-5 relative">
            
            {/* Visual Container */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Back Card Glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-emerald-400/20 to-teal-400/20 blur-xl opacity-75" />

              {/* Main Visual Exchange Interactive Box */}
              <div className="relative bg-white rounded-3xl p-6 shadow-xl border border-slate-200/90 space-y-5">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Live Campus Exchange
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Match Found!
                  </span>
                </div>

                {/* Exchange Card 1 (Student A) */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 hover:border-emerald-300 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-200 overflow-hidden shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&auto=format&fit=crop&q=80"
                        alt="DBMS Book"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 line-clamp-1">DBMS Textbook (7th Ed)</div>
                      <div className="text-[11px] text-slate-500">Alex M. • CS Junior</div>
                      <div className="text-[10px] font-semibold text-emerald-700">Wants: Python Book</div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                    Offer
                  </span>
                </div>

                {/* Animated Exchange Connector Badge */}
                <div className="flex items-center justify-center -my-2 relative z-10">
                  <div className="bg-emerald-600 text-white p-2.5 rounded-full shadow-md shadow-emerald-600/30 border-2 border-white flex items-center gap-1.5 text-xs font-bold px-4">
                    <Repeat className="w-4 h-4 animate-spin-slow" />
                    <span>Direct Item Swap</span>
                  </div>
                </div>

                {/* Exchange Card 2 (Student B) */}
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200 flex items-center justify-between gap-3 hover:border-emerald-400 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-200 overflow-hidden shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1532012197267-da84d127e765?w=200&auto=format&fit=crop&q=80"
                        alt="Python Book"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 line-clamp-1">Python Programming</div>
                      <div className="text-[11px] text-slate-500">David K. • Software Eng</div>
                      <div className="text-[10px] font-semibold text-emerald-700">Wants: DBMS Book</div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-teal-100 text-teal-800 shrink-0">
                    Matches!
                  </span>
                </div>

                {/* Status bar */}
                <div className="pt-2 text-center text-xs text-slate-500 font-medium flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Meetup point: Main Library Entrance at 2:00 PM</span>
                </div>

              </div>

              {/* Floating Pill Overlay Left */}
              <div className="absolute -bottom-5 -left-5 bg-white p-3 rounded-2xl shadow-lg border border-slate-200 flex items-center gap-2 text-xs font-bold text-slate-800 hidden sm:flex">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>Lab Coats Donated: 100% Free</span>
              </div>

              {/* Floating Pill Overlay Right */}
              <div className="absolute -top-4 -right-4 bg-slate-900 text-white px-3.5 py-2 rounded-2xl shadow-lg text-xs font-semibold flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Cash Required</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
