import type { Metadata } from 'next';
import MotionFade from '@/components/MotionFade';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import { serviceItems } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Services | Aero Sky Visuals',
  description: 'Drone videography, construction progress documentation, and real estate video editing services.',
};

export default function ServicesPage() {
  return (
    <div className="section-padding">
      <div className="container-tight space-y-12">
        <SectionHeader
          eyebrow="Services"
          title="Media production designed for real estate performance"
          description="From aerial capture to AI-assisted timelapses, we create visuals that support sales teams, project leads, and marketing channels."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceItems.map((service, index) => (
            <MotionFade key={service.title} delay={index * 0.05}>
              <ServiceCard {...service} />
            </MotionFade>
          ))}
        </div>
      </div>
    </div>
  );
}
