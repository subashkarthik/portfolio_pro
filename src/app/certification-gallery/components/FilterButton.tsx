'use client';

interface FilterButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  count: number;
}

export default function FilterButton({ label, isActive, onClick, count }: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
        isActive
          ? 'bg-accent/10 text-accent border border-accent/30' :'bg-surface text-text-secondary border border-brand hover:text-white hover:border-brand-hover'
      }`}
    >
      {label}
      <span className="ml-2 text-xs opacity-70">({count})</span>
    </button>
  );
}