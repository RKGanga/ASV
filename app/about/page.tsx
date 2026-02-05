import type { Metadata } from 'next';
import MotionFade from '@/components/MotionFade';
import SectionHeader from '@/components/SectionHeader';

export const metadata: Metadata = {
  title: 'About | Aero Sky Visuals',
  description: 'Aero Sky Visuals is a dedicated real estate and construction media agency.',
};

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="container-tight space-y-16">
        <SectionHeader
          eyebrow="About Us"
          title="A media agency focused on the built environment"
          description="Aero Sky Visuals collaborates with developers, builders, and commercial real estate teams to craft consistent, investor-ready storytelling across every phase of a project."
        />

        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
          <MotionFade>
            <div className="card space-y-6 p-8">
              <h3 className="text-2xl font-semibold text-ink">Agency Standards</h3>
              <p className="text-sm text-slate/75">
                Our production workflows are designed around compliance, safety, and reliable scheduling. We plan every
                flight with location-specific risk mitigation and provide consistent delivery timelines for internal and
                external stakeholders.
              </p>
              <div className="space-y-3">
                {[
                  'FAA-certified drone pilots and insured operations.',
                  'Dedicated post-production team for motion graphics.',
                  'Archival management for quarterly reporting and investor decks.',
                ].map((point) => (
                  <div key={point} className="flex gap-3 text-sm text-slate/80">
                    <span className="text-accent">■</span>
                    <p>{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </MotionFade>

          <MotionFade delay={0.1}>
            <div className="card space-y-6 p-8">
              <div className="h-56 rounded-2xl bg-gradient-to-br from-steel via-white to-accent/10" />
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-accent">Founder</p>
                <h3 className="text-2xl font-semibold text-ink">Badrinadh Emani</h3>
                <p className="text-sm text-slate/75">
                  Certified UAV pilot with 12+ years in real estate media production and construction documentation.
                </p>
              </div>
              <div className="space-y-2 text-sm text-slate/70">
                <p>• FAA Part 107 Licensed</p>
                <p>• OSHA 30 Certified for construction sites</p>
                <p>• 400+ development projects captured</p>
              </div>
            </div>
          </MotionFade>
        </div>
      </div>
    </div>
  );
}
