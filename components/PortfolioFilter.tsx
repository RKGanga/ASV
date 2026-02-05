'use client';

import { useMemo, useState } from 'react';
import { portfolioCategories, portfolioItems } from '@/lib/data';

const PortfolioFilter = () => {
  const [active, setActive] = useState('All');

  const visibleItems = useMemo(() => {
    if (active === 'All') {
      return portfolioItems;
    }
    return portfolioItems.filter((item) => item.category === active);
  }, [active]);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-3">
        {portfolioCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.25em] transition ${
              active === category
                ? 'border-accent text-accent'
                : 'border-line text-slate/60 hover:border-accent hover:text-accent'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {visibleItems.map((item) => (
          <div key={item.title} className="card overflow-hidden">
            <div className="relative h-48 bg-gradient-to-br from-steel via-white to-accent/10">
              <div className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-[0.4em] text-slate/50">
                Video / Thumbnail Placeholder
              </div>
            </div>
            <div className="space-y-3 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-accent/80">{item.category}</p>
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <p className="text-sm text-slate/75">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioFilter;
