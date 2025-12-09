import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import EducationTimeline from './components/EducationTimeline';

export const metadata: Metadata = {
  title: 'Education Timeline - SUBASH',
  description: 'Explore my academic foundation, key achievements, and continuous learning journey that demonstrates my commitment to technical excellence and professional growth.',
};

export default function EducationTimelinePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <EducationTimeline />
    </main>
  );
}