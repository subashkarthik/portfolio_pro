import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import SkillsInteractive from './components/SkillsInteractive';

export const metadata: Metadata = {
  title: 'Skills Observatory - SUBASH',
  description: 'Explore comprehensive technical competencies including frontend development with React and Next.js, backend expertise with Node.js, database management, cloud technologies, and modern development tools. Interactive showcase with visual proficiency indicators demonstrating 5+ years of full-stack development experience.',
};

export default function SkillsObservatoryPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <SkillsInteractive />
      </main>
    </>
  );
}