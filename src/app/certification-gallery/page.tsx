import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import CertificationGalleryInteractive from './components/CertificationGalleryInteractive';

export const metadata: Metadata = {
  title: 'Certification Gallery - SUBASH',
  description: 'Explore verified professional certifications demonstrating continuous learning and technical expertise across cloud computing, full-stack development, DevOps, and modern web technologies.',
};

export default function CertificationGalleryPage() {
  return (
    <>
      <Header />
      <main>
        <CertificationGalleryInteractive />
      </main>
    </>
  );
}