import Image from 'next/image';
import LinkWithLoader from '@/components/LinkWithLoader';

const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      <div className="container-tight flex items-center justify-between py-5">
        <LinkWithLoader href="/" className="flex items-center gap-3">
          <Image
            src="/ASV_logo-removebg.jpeg"
            alt="Aero Sky Visuals logo"
            width={140}
            height={48}
            className="h-10 w-auto transition-transform duration-300 hover:scale-[1.03]"
            priority
          />
          <span className="text-display hidden text-sm font-semibold uppercase tracking-[0.35em] text-white md:inline">
            Aero Sky Visuals
          </span>
        </LinkWithLoader>
        <nav className="hidden items-center gap-8 text-sm uppercase tracking-[0.25em] text-white/80 md:flex">
          <LinkWithLoader href="/" className="transition hover:text-white">
            Home
          </LinkWithLoader>
          <LinkWithLoader href="/services" className="transition hover:text-white">
            Services
          </LinkWithLoader>
          <LinkWithLoader href="/portfolio" className="transition hover:text-white">
            Portfolio
          </LinkWithLoader>
          <LinkWithLoader href="/about" className="transition hover:text-white">
            About
          </LinkWithLoader>
          <LinkWithLoader href="/contact" className="transition hover:text-white">
            Contact
          </LinkWithLoader>
        </nav>
        <LinkWithLoader
          href="/contact"
          className="rounded-full border border-accent/60 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-white transition hover:border-accent hover:bg-accent hover:text-white"
        >
          Get a Quote
        </LinkWithLoader>
      </div>
    </header>
  );
};

export default SiteHeader;
