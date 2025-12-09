'use client';

import { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';
import FilterButton from './FilterButton';
import Icon from '@/components/ui/AppIcon';

interface Technology {
  name: string;
  icon: string;
}

interface ProjectMetric {
  label: string;
  value: string;
  icon: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  technologies: Technology[];
  metrics: ProjectMetric[];
  githubUrl: string;
  liveUrl: string;
  category: string;
}

interface FilterCategory {
  id: string;
  label: string;
  icon: string;
}

const ProjectShowcaseInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const filterCategories: FilterCategory[] = [
  { id: 'All', label: 'All Projects', icon: 'RectangleStackIcon' },
  { id: 'Full Stack', label: 'Full Stack', icon: 'ServerIcon' },
  { id: 'Frontend', label: 'Frontend', icon: 'DevicePhoneMobileIcon' },
  { id: 'Backend', label: 'Backend', icon: 'CircleStackIcon' },
  { id: 'Mobile', label: 'Mobile', icon: 'DevicePhoneMobileIcon' }];


  const projects: Project[] = [
  {
    id: 1,
    title: 'Colour Detection From Images',
    description: 'Detects colours from any images and shows the exact colour and nearest colour name. It utilizes a comprehensive database to accurately identify shades.',
    image: "/assets/colour_detection_app_interface_1765271538284.png",
    alt: 'Colour detection app interface showing image analysis',
    technologies: [
    { name: 'Python', icon: 'CommandLineIcon' },
    { name: 'Streamlit', icon: 'CodeBracketIcon' }],

    metrics: [
    { label: 'Accuracy', value: '99.0%', icon: 'CheckBadgeIcon' },
    { label: 'Database', value: '132k+', icon: 'CircleStackIcon' },
    { label: 'Shades', value: 'Colors', icon: 'SwatchIcon' }],

    githubUrl: '#',
    liveUrl: 'https://colour-detecting-software.streamlit.app',
    category: 'Full Stack'
  }];


  useEffect(() => {
    if (!isHydrated) return;

    let filtered = projects;

    if (activeFilter !== 'All') {
      filtered = filtered.filter((project) => project.category === activeFilter);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (project) =>
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some((tech) =>
        tech.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    setFilteredProjects(filtered);
  }, [activeFilter, searchQuery, isHydrated]);

  const getProjectCount = (category: string) => {
    if (category === 'All') return projects.length;
    return projects.filter((p) => p.category === category).length;
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="w-full px-6 lg:px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="h-12 bg-surface/50 rounded-lg animate-pulse mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) =>
              <div key={i} className="bg-surface/50 rounded-xl h-96 animate-pulse" />
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="w-full px-6 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30 mb-6">
              <Icon name="RocketLaunchIcon" size={20} className="text-accent" />
              <span className="text-accent font-semibold text-sm">Featured Work</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Project <span className="gradient-brand bg-clip-text text-transparent">Showcase</span>
            </h1>
            <p className="text-text-secondary text-lg max-w-3xl mx-auto leading-relaxed">
              Explore my portfolio of innovative solutions that demonstrate technical expertise, creative problem-solving, and measurable impact across diverse domains.
            </p>
          </div>

          <div className="mb-8 space-y-6">
            <div className="relative">
              <Icon
                name="MagnifyingGlassIcon"
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />

              <input
                type="text"
                placeholder="Search projects by name, technology, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-surface text-white rounded-lg border border-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all duration-300" />

            </div>

            <div className="flex flex-wrap gap-3">
              {filterCategories.map((category) =>
              <FilterButton
                key={category.id}
                label={category.label}
                icon={category.icon}
                isActive={activeFilter === category.id}
                onClick={() => setActiveFilter(category.id)}
                count={getProjectCount(category.id)} />

              )}
            </div>
          </div>

          {filteredProjects.length > 0 ?
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) =>
            <ProjectCard key={project.id} {...project} />
            )}
            </div> :

          <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-surface rounded-full mb-6">
                <Icon name="FolderOpenIcon" size={40} className="text-text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">No Projects Found</h3>
              <p className="text-text-secondary max-w-md mx-auto">
                Try adjusting your search or filter criteria to find what you're looking for.
              </p>
            </div>
          }

          <div className="mt-16 text-center">
            <div className="inline-block bg-surface rounded-xl p-8 border border-brand">
              <Icon name="LightBulbIcon" size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Have a Project in Mind?</h3>
              <p className="text-text-secondary mb-6 max-w-md">
                Let's collaborate to bring your vision to life with cutting-edge technology and innovative solutions.
              </p>
              <a
                href="/hero-landing-zone#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-brand transform hover:scale-105 transition-all duration-300">

                <span>Start a Conversation</span>
                <Icon name="ArrowRightIcon" size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>);

};

export default ProjectShowcaseInteractive;