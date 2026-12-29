import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  CreditCard,
  FolderArchive,
  Globe,
  Handshake,
  Laptop,
  Megaphone,
  MessageSquareWarning,
  Search,
  Share2,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { PricingCard } from '../components/PricingCard';
import { Reveal } from '../components/Reveal';
import { SectionWrapper } from '../components/SectionWrapper';
import { MOTION_EASE } from '../config';
import { CONTENT } from '../data/content';

const PRODUCT_ICONS = {
  residents: Users,
  payment: CreditCard,
  charges: Wallet,
  complaints: MessageSquareWarning,
  analytics: BarChart3,
  documents: FolderArchive,
};

const PLACE_ICONS = {
  web: Laptop,
  landing: Globe,
  onboarding: Sparkles,
  mobile: Smartphone,
};

const PROMO_ICONS = {
  seo: Search,
  social: Share2,
  partners: Handshake,
  ads: Megaphone,
  demos: Users,
};

/**
 * Section 5: Marketing Mix - The 4 Ps (Light)
 * Interactive tabs with Framer Motion layoutId sliding indicator.
 */
export function MarketingMix() {
  const { marketingMix } = CONTENT;
  const [activeTab, setActiveTab] = useState('product');

  return (
    <SectionWrapper id="marketing-mix" theme="light">
      <div id="marketing" className="scroll-mt-24">
      <Reveal className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-amberBrand-600">
          {marketingMix.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-primary">
          {marketingMix.title}
        </h2>
        <p className="mt-3 text-base text-ink-secondary">{marketingMix.subtitle}</p>
      </Reveal>

      {/* Tab Bar with Framer Motion layoutId */}
      <div
        role="tablist"
        aria-label="Marketing Mix 4 Ps"
        className="mx-auto max-w-xl grid grid-cols-4 gap-1.5 rounded-2xl bg-white border border-surface-border p-1.5 shadow-light-card mb-10"
      >
        {marketingMix.tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors z-10 ${
                isActive ? 'text-white' : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="marketing-mix-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-navy-btn-gradient shadow-navy-btn -z-10"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'product' && (
          <motion.div
            key="product"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: MOTION_EASE }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <h3 className="text-xl font-bold text-ink-primary">
                {marketingMix.product.headline}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-900 px-3.5 py-1.5 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                {marketingMix.product.trialBanner}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {marketingMix.product.features.map((feat) => {
                const Icon = PRODUCT_ICONS[feat.id] || Users;
                return (
                  <div
                    key={feat.id}
                    className="light-card-surface rounded-2xl p-5 hover:shadow-light-card-hover transition-shadow duration-300"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-navy-800 text-white flex items-center justify-center">
                        <Icon className="w-5 h-5 text-amberBrand-400" />
                      </div>
                      {feat.status === 'planned' && (
                        <span className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                          Planned
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-ink-primary">{feat.title}</h4>
                    <p className="mt-1 text-sm text-ink-secondary leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {activeTab === 'price' && (
          <motion.div
            key="price"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: MOTION_EASE }}
          >
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-ink-primary">
                {marketingMix.price.headline}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                {marketingMix.price.note}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {marketingMix.price.plans.map((plan) => (
                <PricingCard key={plan.id} plan={plan} />
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'place' && (
          <motion.div
            key="place"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: MOTION_EASE }}
          >
            <h3 className="text-xl font-bold text-ink-primary mb-6">
              {marketingMix.place.headline}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {marketingMix.place.channels.map((ch) => {
                const Icon = PLACE_ICONS[ch.id] || Globe;
                return (
                  <div
                    key={ch.id}
                    className="light-card-surface rounded-2xl p-6 flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-navy-800 text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-amberBrand-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-ink-primary">{ch.title}</h4>
                        {ch.status === 'planned' && (
                          <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                            Planned
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-ink-secondary">
                        {ch.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {activeTab === 'promotion' && (
          <motion.div
            key="promotion"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: MOTION_EASE }}
          >
            <h3 className="text-xl font-bold text-ink-primary mb-6">
              {marketingMix.promotion.headline}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {marketingMix.promotion.channels.map((ch) => {
                const Icon = PROMO_ICONS[ch.id] || Megaphone;
                return (
                  <div key={ch.id} className="light-card-surface rounded-2xl p-5">
                    <div className="w-10 h-10 rounded-xl bg-amber-gradient flex items-center justify-center mb-3 shadow-sm">
                      <Icon className="w-5 h-5 text-navy-950" />
                    </div>
                    <h4 className="font-bold text-ink-primary">{ch.title}</h4>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {ch.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
