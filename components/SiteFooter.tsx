import LinkWithLoader from '@/components/LinkWithLoader';

const SiteFooter = () => {
  return (
    <footer className="border-t border-line bg-slate">
      <div className="container-tight grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="text-display text-sm uppercase tracking-[0.3em] text-white/70">Aero Sky Visuals</p>
          <p className="text-lg text-white">
            Premium aerial and ground visual media for real estate, construction, and development teams.
          </p>
        </div>
        <div className="space-y-3 text-sm text-white/70">
          <p className="uppercase tracking-[0.3em] text-white/50">Explore</p>
          <LinkWithLoader href="/services" className="block transition hover:text-white">
            Services
          </LinkWithLoader>
          <LinkWithLoader href="/portfolio" className="block transition hover:text-white">
            Portfolio
          </LinkWithLoader>
          <LinkWithLoader href="/about" className="block transition hover:text-white">
            About
          </LinkWithLoader>
        </div>
        <div className="space-y-3 text-sm text-white/70">
          <p className="uppercase tracking-[0.3em] text-white/50">Connect</p>
          <p>aeroskyvisuals@gmail.com</p>
          <p>+91 9010109927</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs uppercase tracking-[0.4em] text-white/40">
        @2026 ASV. All rights reserved.
      </div>
    </footer>
  );
};

export default SiteFooter;
