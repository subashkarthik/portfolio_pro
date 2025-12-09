'use client';

interface SkillFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function SkillFilter({ categories, activeCategory, onCategoryChange }: SkillFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
            activeCategory === category
              ? 'bg-gradient-to-r from-primary to-accent text-white shadow-brand'
              : 'bg-surface/50 text-text-secondary hover:text-white hover:bg-surface border border-brand'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}