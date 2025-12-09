import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ProjectShowcaseInteractive from './components/ProjectShowcaseInteractive';

export const metadata: Metadata = {
  title: 'Project Showcase - SUBASH',
  description: 'Explore my portfolio of innovative full-stack development projects featuring e-commerce platforms, task management systems, analytics dashboards, and mobile applications with proven results and measurable impact.',
};

export default function ProjectShowcasePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ProjectShowcaseInteractive />
    </main>
  );
}