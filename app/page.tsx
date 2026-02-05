import LinkWithLoader from '@/components/LinkWithLoader';
import MotionFade from '@/components/MotionFade';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import { portfolioItems, serviceItems, trustIndicators } from '@/lib/data';

export default function HomePage() {
  return (
    <div className="bg-hero-glow">
      <section className="relative min-h-[25vh] overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/Verdant_Ridge_Residential_Plots_Video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-transparent" />
        <div className="hero-orbit" />
        <div className="relative container-tight flex min-h-[25vh] flex-col justify-center gap-8 py-24">
          <MotionFade>
            <span className="badge">Real Estate & Construction Media Agency</span>
          </MotionFade>
          <MotionFade delay={0.1}>
            <h1 className="text-display hero-text-shadow max-w-5xl text-4xl font-semibold text-ink md:text-6xl">
        Drone-led visual storytelling that accelerates leasing, investor confidence, and build momentum.
      </h1>
          </MotionFade>
          <MotionFade delay={0.2}>
            <p className="hero-text-shadow max-w-2xl text-lg text-slate/90">
              Aero Sky Visuals partners with builders and developers to deliver cinematic aerial media, consistent
              progress documentation, and conversion-focused social content.
            </p>
          </MotionFade>
          <MotionFade delay={0.3}>
            <div className="flex flex-wrap gap-4">
              <LinkWithLoader
                href="/portfolio"
                className="rounded-full bg-accent px-6 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:bg-ember"
              >
                View Portfolio
              </LinkWithLoader>
              <LinkWithLoader
                href="/contact"
                className="rounded-full border border-white/40 px-6 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:border-accent"
              >
                Get a Quote
              </LinkWithLoader>
            </div>
          </MotionFade>
          <MotionFade delay={0.4}>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-white/70">
              {trustIndicators.map((indicator) => (
                <span key={indicator} className="rounded-full border border-white/25 px-4 py-2">
                  {indicator}
                </span>
              ))}
            </div>
          </MotionFade>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-tight space-y-12">
          <SectionHeader
            eyebrow="Services"
            title="Visual systems built for modern real estate marketing"
            description="Five core offerings engineered to support listings, stakeholder reporting, and ongoing construction visibility."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-panel-glow">
        <div className="container-tight space-y-12">
          <SectionHeader
            eyebrow="Featured Portfolio"
            title="Recent visuals from real-world development partners"
            description="A sampling of aerial films, progress captures, and social-first edits across multiple asset classes."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {portfolioItems.slice(0, 4).map((item) => (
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
      </section>

      <section className="section-padding">
        <div className="container-tight grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Precision capture backed by operational reliability"
            description="We function as an extension of your marketing and project teams, with structured flight planning, consistent delivery cadences, and post-production designed for stakeholders."
          />
          <div className="card flex flex-col gap-6 p-8 bg-steel">
            {[
              'Dedicated production crews for active construction zones.',
              'Licensed pilots with insured flight operations and compliance workflows.',
              'Post-production team delivering branded motion graphics within 72 hours.',
              'Monthly reporting cadence and archive management for leadership updates.',
            ].map((point) => (
              <div key={point} className="flex gap-3 text-sm text-slate/80">
                <span className="text-accent">■</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-steel">
        <div className="container-tight flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-accent">Ready for lift-off?</p>
            <h2 className="text-3xl font-semibold text-ink md:text-4xl">
              Schedule your next aerial shoot with Aero Sky Visuals.
            </h2>
          </div>
          <LinkWithLoader
            href="/contact"
            className="rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:bg-accent"
          >
            Book a Shoot
          </LinkWithLoader>
        </div>
      </section>
    </div>
  );
}
