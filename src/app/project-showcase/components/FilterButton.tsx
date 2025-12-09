'use client';

import Icon from '@/components/ui/AppIcon';

interface FilterButtonProps {
  label: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
  count: number;
}

const FilterButton = ({ label, icon, isActive, onClick, count }: FilterButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 ${
        isActive
          ? 'bg-accent text-background shadow-brand'
          : 'bg-surface text-text-secondary hover:bg-surface/80 hover:text-white border border-border hover:border-accent/50'
      }`}
    >
      <Icon name={icon as any} size={18} />
      <span>{label}</span>
      <span
        className={`px-2 py-0.5 rounded-full text-xs font-bold ${
          isActive ? 'bg-background/20' : 'bg-muted'
        }`}
      >
        {count}
      </span>
    </button>
  );
};

export default FilterButton;