'use client';

import { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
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

interface ProjectCardProps {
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

const ProjectCard = ({
  title,
  description,
  image,
  alt,
  technologies,
  metrics,
  githubUrl,
  liveUrl,
  category
}: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative bg-surface rounded-xl overflow-hidden border border-brand hover:border-brand-hover transition-all duration-500 hover:shadow-brand"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-64 overflow-hidden">
        <AppImage
          src={image}
          alt={alt}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-90" />
        
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-accent/20 backdrop-blur-sm text-accent text-xs font-semibold rounded-full border border-accent/30">
            {category}
          </span>
        </div>

        <div
          className={`absolute inset-0 flex items-center justify-center gap-4 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-surface/90 backdrop-blur-sm rounded-lg hover:bg-accent hover:scale-110 transition-all duration-300 group/btn"
            aria-label="View GitHub repository"
          >
            <Icon
              name="CodeBracketIcon"
              size={24}
              className="text-white group-hover/btn:text-background"
            />
          </a>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-accent/90 backdrop-blur-sm rounded-lg hover:bg-accent hover:scale-110 transition-all duration-300 group/btn"
            aria-label="View live demo"
          >
            <Icon
              name="ArrowTopRightOnSquareIcon"
              size={24}
              className="text-background"
            />
          </a>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
          {description}
        </p>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-lg border border-border hover:border-accent/50 transition-colors duration-300"
            >
              <Icon name={tech.icon as any} size={16} className="text-accent" />
              <span className="text-xs font-medium text-text-secondary">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Icon
                  name={metric.icon as any}
                  size={16}
                  className="text-accent"
                />
              </div>
              <div className="text-lg font-bold text-white">{metric.value}</div>
              <div className="text-xs text-text-secondary">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;