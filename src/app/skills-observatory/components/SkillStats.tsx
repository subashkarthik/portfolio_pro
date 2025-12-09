interface StatItem {
  label: string;
  value: string;
  icon: string;
}

interface SkillStatsProps {
  stats: StatItem[];
}

export default function SkillStats({ stats }: SkillStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-brand hover:border-brand-hover transition-all duration-300 hover:shadow-brand transform hover:scale-105"
        >
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-3xl">
              {stat.icon}
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}