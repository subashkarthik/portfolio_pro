import Icon from '@/components/ui/AppIcon';

interface StatsCardProps {
  icon: string;
  value: string;
  label: string;
  color: string;
}

export default function StatsCard({ icon, value, label, color }: StatsCardProps) {
  return (
    <div className="bg-surface rounded-xl border border-brand p-6 hover:border-brand-hover hover:shadow-brand transition-all duration-300">
      <div className="flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-lg bg-${color}/10 flex items-center justify-center`}>
          <Icon name={icon as any} size={24} className={`text-${color}`} />
        </div>
        <div>
          <p className="text-3xl font-bold text-white">{value}</p>
          <p className="text-sm text-text-secondary">{label}</p>
        </div>
      </div>
    </div>
  );
}