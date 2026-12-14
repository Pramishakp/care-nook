import React, { useState } from 'react';
import { ContextualShell, MaterialIcon } from '../components/AppShell';
import { REMEDIES_CATALOG, STORE_PRODUCTS_CATALOG } from '../data/seedData';
import { useCareNook } from '../store/useCareNookStore';

const CONCERNS = ['All', 'Dandruff & Flakes', 'Dry Skin', 'Hair Fall', 'Trim Reminder'] as const;

export const RemediesScreen: React.FC = () => {
  const { state, navigate, toggleShelfProduct } = useCareNook();
  const [selectedConcern, setSelectedConcern] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRemedies = REMIDIES_FILTER(selectedConcern, searchQuery);
  const filteredProducts = STORE_PRODUCTS_CATALOG.filter((prod) => {
    if (selectedConcern !== 'All' && prod.concern !== selectedConcern) return false;
    if (searchQuery.trim() && !prod.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  function REMIDIES_FILTER(concern: string, q: string) {
    return REMEDIES_CATALOG.filter((rem) => {
      if (concern !== 'All' && rem.concern !== concern) return false;
      if (q.trim() && !rem.title.toLowerCase().includes(q.toLowerCase()) && !rem.description.toLowerCase().includes(q.toLowerCase())) {
        return false;
      }
      return true;
    });
  }

  return (
    <ContextualShell
      title="Help &amp; Remedies"
      subtitle={`${state.profile.city}, US • ${state.profile.weatherTempC}°C`}
      backLabel="Back to Care"
      onBack={() => navigate('care', { dir: 'left' })}
    >
      {/* Unified Search & Problem Concern Chips */}
      <section className="flex flex-col gap-3">
        <h1 className="font-headline text-[26px] leading-[32px] font-semibold text-light-primary dark:text-dark-primary">
          How can we help?
        </h1>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ask a question or type a problem..."
            aria-label="Ask a question or type a problem"
            className="flex-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
          />
          <button
            type="button"
            aria-label="Search remedies"
            className="w-10 h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0"
          >
            <MaterialIcon name="search" className="text-[20px]" />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label="Select concern">
          {CONCERNS.map((c) => {
            const active = selectedConcern === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedConcern(c)}
                className={`min-h-[40px] px-3.5 py-2 rounded-[12px] border text-[13px] font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </section>

      {/* Option 1: DIY at Home */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            DIY at Home
          </h2>
          <span className="text-[13px] font-bold px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container">
            Gentle option
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {filteredRemedies.map((rem) => (
            <article
              key={rem.id}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-3"
            >
              <header className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-headline text-[17px] leading-[23px] font-semibold text-light-primary dark:text-dark-primary">
                    {rem.title}
                  </h3>
                  <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {rem.meta}
                  </p>
                </div>
              </header>

              <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-light-on-surface-variant">
                {rem.description}
              </p>

              <footer className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {rem.caution}
                </span>
                <button
                  type="button"
                  onClick={() => navigate('diy', { dir: 'right' })}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-bold"
                >
                  Use Today
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Option 2: Store Products in Your Region */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Store Picks ({state.profile.country === 'United States' ? 'US' : state.profile.country})
          </h2>
          <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            OTC pharmacies
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {filteredProducts.map((prod) => {
            const added = state.shelfIds.includes(prod.id);
            return (
              <article
                key={prod.id}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-3"
              >
                <header className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-headline text-[17px] leading-[23px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {prod.name}
                    </h3>
                    <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {prod.detail}
                    </p>
                  </div>
                  <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary bg-light-surface-variant dark:bg-dark-surface-variant px-2.5 py-1 rounded-full shrink-0 tabular-nums">
                    {prod.priceLabel}
                  </span>
                </header>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                  <span className="text-[13px] text-light-secondary dark:text-dark-secondary">
                    {prod.benefit}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleShelfProduct(prod.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-[10px] border text-[13px] font-bold transition-colors ${
                      added
                        ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-light-secondary/30'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    {added ? 'Added to Shelf' : '+ Add to Shelf'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </ContextualShell>
  );
};
