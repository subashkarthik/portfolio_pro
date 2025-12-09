import Icon from '@/components/ui/AppIcon';

interface Philosophy {
  icon: string;
  title: string;
  description: string;
}

interface PhilosophyCardProps {
  philosophy: Philosophy;
  index: number;
}

export default function PhilosophyCard({ philosophy, index }: PhilosophyCardProps) {
  return (
    <div
      className="group relative bg-surface/50 backdrop-blur-sm border border-brand rounded-xl p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-brand"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative space-y-4">
        <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
          <Icon name={philosophy.icon as any} size={28} className="text-white" />
        </div>
        
        <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
          {philosophy.title}
        </h3>
        
        <p className="text-text-secondary leading-relaxed">
          {philosophy.description}
        </p>
      </div>
    </div>
  );
}