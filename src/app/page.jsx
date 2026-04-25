import { Hero } from '@/components/home/Hero';
import { CampaignIntro } from '@/components/home/CampaignIntro';
import { FeatureCards } from '@/components/home/FeatureCards';
import { CallToAction } from '@/components/home/CallToAction';

export default function Home() {
  return (
    <>
      <Hero />
      <CampaignIntro />
      <FeatureCards />
      <CallToAction />
    </>
  );
}
