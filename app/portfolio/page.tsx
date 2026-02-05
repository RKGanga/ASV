import type { Metadata } from 'next';
import SectionHeader from '@/components/SectionHeader';
import PortfolioFilter from '@/components/PortfolioFilter';

export const metadata: Metadata = {
  title: 'Portfolio | Aero Sky Visuals',
  description: 'A curated set of real estate, construction, and social media visual work.',
};

export default function PortfolioPage() {
  return (
    <div className="section-padding">
      <div className="container-tight space-y-12">
        <SectionHeader
          eyebrow="Portfolio"
          title="Real-world visuals from development partners"
          description="Filter by asset class to explore aerial stories that elevate investor updates, listings, and construction documentation."
        />
        <PortfolioFilter />
      </div>
    </div>
  );
}
