import Icon from '@/components/ui/AppIcon';

interface Value {
  icon: string;
  title: string;
  description: string;
}

interface ValueCardProps {
  value: Value;
}

export default function ValueCard({ value }: ValueCardProps) {
  return (
    <div className="group relative bg-surface/30 backdrop-blur-sm border border-brand/50 rounded-xl p-8 hover:border-accent transition-all duration-300 hover:shadow-brand">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative flex items-start space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center border border-accent/30 group-hover:scale-110 transition-transform duration-300">
          <Icon name={value.icon as any} size={24} className="text-accent" />
        </div>
        
        <div className="flex-1 space-y-2">
          <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors duration-300">
            {value.title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            {value.description}
          </p>
        </div>
      </div>
    </div>
  );
}