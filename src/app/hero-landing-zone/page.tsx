import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroContent from './components/HeroContent';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import FooterSection from './components/FooterSection';

export const metadata: Metadata = {
  title: 'Hero Landing Zone - Subash Karthikeyan',
  description: 'Immersive introduction to Subash Karthikeyan, a full-stack developer specializing in crafting exceptional digital experiences through clean code, innovative solutions, and user-centric design. Explore skills, projects, and professional journey.',
};

export default function HeroLandingZonePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HeroContent />
        <AboutSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}