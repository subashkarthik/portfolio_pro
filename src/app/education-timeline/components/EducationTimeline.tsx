'use client';

import { useState, useEffect } from 'react';
import TimelineItem from './TimelineItem';
import Icon from '@/components/ui/AppIcon';

interface Project {
  title: string;
  description: string;
  technologies: string[];
}

interface Education {
  id: number;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  description: string;
  achievements: string[];
  coursework: string[];
  projects?: Project[];
}

const mockEducationData: Education[] = [
  {
    id: 1,
    degree: 'B.Tech in Information Technology',
    institution: 'E.S. College of Engineering and Technology',
    location: 'Villupuram',
    period: '2023 - 2027 (Expected)',
    gpa: '8.5',
    description: 'Pursuing undergraduate degree with a strong focus on Information Technology, software engineering, and data science fundamentals.',
    achievements: [
      'Selected in top 100 students in State Level DataScience NM Hackathon out of 20,000 participants',
      'Consistent academic performance with 8.5 GPA',
    ],
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Web Technology',
      'Operating Systems',
      'Object Oriented Programming',
      'Computer Networks',
    ],
    projects: [],
  },
];

export default function EducationTimeline() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleToggle = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <div className="h-12 bg-surface/50 rounded-lg w-64 mx-auto mb-4 animate-pulse" />
            <div className="h-6 bg-surface/50 rounded-lg w-96 mx-auto animate-pulse" />
          </div>
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 bg-surface/50 rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-background py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/20 mb-6">
            <Icon name="AcademicCapIcon" size={20} className="text-accent" />
            <span className="text-accent font-semibold text-sm">Academic Journey</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Timeline</span>
          </h1>
          
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A comprehensive overview of my academic foundation, key achievements, and continuous learning journey that shapes my technical expertise.
          </p>
        </div>

        <div className="relative">
          {mockEducationData.map((education, index) => (
            <TimelineItem
              key={education.id}
              degree={education.degree}
              institution={education.institution}
              location={education.location}
              period={education.period}
              gpa={education.gpa}
              description={education.description}
              achievements={education.achievements}
              coursework={education.coursework}
              projects={education.projects}
              isExpanded={expandedId === education.id}
              onToggle={() => handleToggle(education.id)}
              index={index}
            />
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-br from-accent/5 to-primary/5 rounded-2xl border border-accent/20">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
              <Icon name="LightBulbIcon" size={32} className="text-white" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-2">
                Continuous Learning Mindset
              </h3>
              <p className="text-text-secondary">
                Education is a lifelong journey. I actively pursue certifications, online courses, and stay updated with the latest technologies to maintain cutting-edge expertise in full-stack development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}