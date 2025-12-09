'use client';

import { useState, useEffect } from 'react';
import SkillCategory from './SkillCategory';
import SkillFilter from './SkillFilter';
import SkillStats from './SkillStats';
import TechStack from './TechStack';

interface Skill {
  name: string;
  proficiency: number;
  icon: string;
  yearsOfExperience: number;
}

interface SkillCategoryData {
  title: string;
  skills: Skill[];
  categoryIcon: string;
  category: string;
}

interface StatItem {
  label: string;
  value: string;
  icon: string;
}

interface Technology {
  name: string;
  icon: string;
  category: string;
}

export default function SkillsInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const stats: StatItem[] = [
    { label: 'Years of Experience', value: '5+', icon: '🚀' },
    { label: 'Technologies Mastered', value: '30+', icon: '💻' },
    { label: 'Projects Completed', value: '50+', icon: '✅' },
    { label: 'Certifications Earned', value: '12+', icon: '🏆' }
  ];

  const skillCategories: SkillCategoryData[] = [
    {
      title: 'Frontend Development',
      category: 'Frontend',
      categoryIcon: '🎨',
      skills: [
        { name: 'React.js', proficiency: 95, icon: '⚛️', yearsOfExperience: 4 },
        { name: 'Next.js', proficiency: 92, icon: '▲', yearsOfExperience: 3 },
        { name: 'TypeScript', proficiency: 90, icon: '📘', yearsOfExperience: 4 },
        { name: 'Tailwind CSS', proficiency: 95, icon: '🎨', yearsOfExperience: 3 },
        { name: 'JavaScript (ES6+)', proficiency: 93, icon: '🟨', yearsOfExperience: 5 },
        { name: 'HTML5 & CSS3', proficiency: 97, icon: '🌐', yearsOfExperience: 5 }
      ]
    },
    {
      title: 'Backend Development',
      category: 'Backend',
      categoryIcon: '⚙️',
      skills: [
        { name: 'Node.js', proficiency: 88, icon: '🟢', yearsOfExperience: 4 },
        { name: 'Express.js', proficiency: 85, icon: '🚂', yearsOfExperience: 4 },
        { name: 'Python', proficiency: 82, icon: '🐍', yearsOfExperience: 3 },
        { name: 'RESTful APIs', proficiency: 90, icon: '🔌', yearsOfExperience: 4 },
        { name: 'GraphQL', proficiency: 78, icon: '◼️', yearsOfExperience: 2 },
        { name: 'Microservices', proficiency: 75, icon: '🔧', yearsOfExperience: 2 }
      ]
    },
    {
      title: 'Database & Cloud',
      category: 'Database',
      categoryIcon: '💾',
      skills: [
        { name: 'MongoDB', proficiency: 87, icon: '🍃', yearsOfExperience: 4 },
        { name: 'PostgreSQL', proficiency: 83, icon: '🐘', yearsOfExperience: 3 },
        { name: 'Redis', proficiency: 80, icon: '🔴', yearsOfExperience: 2 },
        { name: 'AWS', proficiency: 85, icon: '☁️', yearsOfExperience: 3 },
        { name: 'Docker', proficiency: 82, icon: '🐳', yearsOfExperience: 3 },
        { name: 'Firebase', proficiency: 88, icon: '🔥', yearsOfExperience: 3 }
      ]
    },
    {
      title: 'Tools & Workflow',
      category: 'Tools',
      categoryIcon: '🛠️',
      skills: [
        { name: 'Git & GitHub', proficiency: 93, icon: '🐙', yearsOfExperience: 5 },
        { name: 'VS Code', proficiency: 95, icon: '💙', yearsOfExperience: 5 },
        { name: 'Webpack', proficiency: 80, icon: '📦', yearsOfExperience: 3 },
        { name: 'Jest & Testing', proficiency: 85, icon: '🧪', yearsOfExperience: 3 },
        { name: 'CI/CD', proficiency: 82, icon: '🔄', yearsOfExperience: 2 },
        { name: 'Agile/Scrum', proficiency: 88, icon: '📊', yearsOfExperience: 4 }
      ]
    }
  ];

  const technologies: Technology[] = [
    { name: 'React', icon: '⚛️', category: 'Frontend Framework' },
    { name: 'Next.js', icon: '▲', category: 'React Framework' },
    { name: 'TypeScript', icon: '📘', category: 'Programming Language' },
    { name: 'Node.js', icon: '🟢', category: 'Runtime Environment' },
    { name: 'MongoDB', icon: '🍃', category: 'NoSQL Database' },
    { name: 'PostgreSQL', icon: '🐘', category: 'SQL Database' },
    { name: 'Tailwind', icon: '🎨', category: 'CSS Framework' },
    { name: 'AWS', icon: '☁️', category: 'Cloud Platform' },
    { name: 'Docker', icon: '🐳', category: 'Containerization' },
    { name: 'Git', icon: '🐙', category: 'Version Control' },
    { name: 'GraphQL', icon: '◼️', category: 'Query Language' },
    { name: 'Redux', icon: '🔮', category: 'State Management' },
    { name: 'Jest', icon: '🧪', category: 'Testing Framework' },
    { name: 'Webpack', icon: '📦', category: 'Build Tool' },
    { name: 'Express', icon: '🚂', category: 'Backend Framework' },
    { name: 'Firebase', icon: '🔥', category: 'Backend Service' }
  ];

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

  const filteredSkills = activeCategory === 'All'
    ? skillCategories
    : skillCategories.filter(cat => cat.category === activeCategory);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="w-full px-6 lg:px-12 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-4">
                <span className="text-accent font-semibold">Technical Expertise</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Skills <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Observatory</span>
              </h1>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                A comprehensive showcase of technical competencies, tools, and technologies that power modern web development solutions.
              </p>
            </div>
            <div className="animate-pulse space-y-8">
              <div className="h-32 bg-surface/50 rounded-xl" />
              <div className="h-64 bg-surface/50 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full px-6 lg:px-12 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-4">
              <span className="text-accent font-semibold">Technical Expertise</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Skills <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Observatory</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              A comprehensive showcase of technical competencies, tools, and technologies that power modern web development solutions.
            </p>
          </div>

          <SkillStats stats={stats} />

          <SkillFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {filteredSkills.map((category, index) => (
              <SkillCategory
                key={index}
                title={category.title}
                skills={category.skills}
                categoryIcon={category.categoryIcon}
              />
            ))}
          </div>

          <TechStack technologies={technologies} />
        </div>
      </div>
    </div>
  );
}