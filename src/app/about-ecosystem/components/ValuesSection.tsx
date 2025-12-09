import ValueCard from './ValueCard';

interface Value {
  icon: string;
  title: string;
  description: string;
}

interface ValuesSectionProps {
  values: Value[];
}

export default function ValuesSection({ values }: ValuesSectionProps) {
  return (
    <section className="py-16 px-6 lg:px-12 bg-surface/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Core Values
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            The fundamental beliefs that shape my work ethic and professional relationships
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value, index) => (
            <ValueCard key={index} value={value} />
          ))}
        </div>
      </div>
    </section>
  );
}