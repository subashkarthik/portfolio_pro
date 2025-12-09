import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import AboutInteractive from './components/AboutInteractive';

export const metadata: Metadata = {
  title: 'About Ecosystem - SUBASH',
  description: 'Discover the personal story, professional philosophy, and career narrative of a passionate full-stack developer committed to creating elegant digital solutions through user-centric design and innovative problem-solving.',
};

export default function AboutEcosystemPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <AboutInteractive />
      </main>
    </>
  );
}