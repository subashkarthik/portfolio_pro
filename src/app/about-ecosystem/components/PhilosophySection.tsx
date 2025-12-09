import PhilosophyCard from './PhilosophyCard';

interface Philosophy {
  icon: string;
  title: string;
  description: string;
}

interface PhilosophySectionProps {
  philosophies: Philosophy[];
}

export default function PhilosophySection({ philosophies }: PhilosophySectionProps) {
  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Professional Philosophy
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Core principles that guide my approach to development and problem-solving
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {philosophies.map((philosophy, index) => (
            <PhilosophyCard
              key={index}
              philosophy={philosophy}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}