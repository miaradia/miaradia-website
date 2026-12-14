import { setRequestLocale } from 'next-intl/server';
import ActivitiesSection from '@/components/sections/ActivitiesSection';
import CofavActionsSection from '@/components/sections/CofavActionsSection';
import ContactSection from '@/components/sections/ContactSection';
import GeographicMapSection from '@/components/sections/GeographicMapSection';
import HeroSection from '@/components/sections/HeroSection';
import HistorySection from '@/components/sections/HistorySection';
import ImpactMetricsSection from '@/components/sections/ImpactMetricsSection';
import InteractiveTimelineSection from '@/components/sections/InteractiveTimelineSection';
import MissionSection from '@/components/sections/MissionSection';
import PartnersSection from '@/components/sections/PartnersSection';
import TeamSection from '@/components/sections/TeamSection';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main id="main-content" className="pt-[72px]">
      <HeroSection />
      <ImpactMetricsSection />
      <HistorySection />
      <MissionSection />
      <ActivitiesSection />
      <InteractiveTimelineSection />
      <CofavActionsSection />
      <TeamSection />
      <PartnersSection />
      <GeographicMapSection />
      <ContactSection />
    </main>
  );
}
