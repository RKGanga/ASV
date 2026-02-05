import type { Metadata } from 'next';
import SectionHeader from '@/components/SectionHeader';
import { locations } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contact | Aero Sky Visuals',
  description: 'Book a drone shoot or request a quote from Aero Sky Visuals.',
};

export default function ContactPage() {
  return (
    <div className="section-padding">
      <div className="container-tight grid gap-12 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-10">
          <SectionHeader
            eyebrow="Contact"
            title="Book a Shoot or Request a Quote"
            description="Tell us about your project and we will build a custom media plan for your next launch or progress cycle."
          />
          <form className="card space-y-6 p-8 bg-steel">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                className="rounded-xl border border-line bg-paper px-4 py-3 text-sm text-slate placeholder:text-slate/40"
                placeholder="Name"
                type="text"
                name="name"
                required
              />
              <input
                className="rounded-xl border border-line bg-paper px-4 py-3 text-sm text-slate placeholder:text-slate/40"
                placeholder="Company"
                type="text"
                name="company"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <input
                className="rounded-xl border border-line bg-paper px-4 py-3 text-sm text-slate placeholder:text-slate/40"
                placeholder="Phone"
                type="tel"
                name="phone"
              />
              <input
                className="rounded-xl border border-line bg-paper px-4 py-3 text-sm text-slate placeholder:text-slate/40"
                placeholder="Email"
                type="email"
                name="email"
                required
              />
            </div>
            <textarea
              className="min-h-[140px] rounded-xl border border-line bg-paper px-4 py-3 text-sm text-slate placeholder:text-slate/40"
              placeholder="Message"
              name="message"
              required
            />
            <button
              type="submit"
              className="w-full rounded-full bg-ink px-6 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:bg-accent"
            >
              Request a Quote
            </button>
            <p className="text-center text-xs uppercase tracking-[0.35em] text-slate/60">Book a Shoot</p>
          </form>
        </div>
        <div className="card space-y-6 p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-accent">Service Locations</p>
            <h3 className="mt-3 text-2xl font-semibold text-ink">Multi-market coverage</h3>
            <p className="mt-3 text-sm text-slate/75">
              We operate with regional teams for consistent monthly coverage and rapid deployment for new listings.
            </p>
          </div>
          <div className="space-y-3 text-sm text-slate/75">
            {locations.map((location) => (
              <p key={location}>• {location}</p>
            ))}
          </div>
          <div className="space-y-2 text-sm text-slate/70">
            <p>Email: aeroskyvisuals@gmail.com</p>
            <p>Phone: +91 9010109927</p>
          </div>
        </div>
      </div>
    </div>
  );
}
