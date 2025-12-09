'use client';

import { useState, useEffect } from 'react';
import CertificationCard from './CertificationCard';
import FilterButton from './FilterButton';
import StatsCard from './StatsCard';
import Icon from '@/components/ui/AppIcon';

interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verificationUrl: string;
  image: string;
  alt: string;
  skills: string[];
  description: string;
  category: string;
}

const mockCertifications: Certification[] = [
{
  id: 1,
  title: "State Level DataScience NM Hackathon - Top 100",
  issuer: "Oracle",
  date: "November 2025",
  credentialId: "ORACLE-DS-HACK-2025",
  verificationUrl: "#",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1470b2657-1764669651426.png",
  alt: "Data Science Hackathon Achievement",
  skills: ["Data Science", "Problem Solving", "Innovation", "Teamwork"],
  description: "Selected as one of the top 100 students out of 20,000 participants in a prestigious State Level DataScience NM Hackathon organized by Oracle.",
  category: "Data Science"
}];


const categories = [
{ label: "All Certifications", value: "all" },
{ label: "Data Science", value: "Data Science" },
{ label: "Cloud", value: "Cloud" },
{ label: "Frontend", value: "Frontend" },
{ label: "DevOps", value: "DevOps" },
{ label: "Database", value: "Database" },
{ label: "Full Stack", value: "Full Stack" },
{ label: "Programming", value: "Programming" }];


export default function CertificationGalleryInteractive() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredCertifications, setFilteredCertifications] = useState(mockCertifications);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (activeFilter === "all") {
      setFilteredCertifications(mockCertifications);
    } else {
      setFilteredCertifications(
        mockCertifications.filter((cert) => cert.category === activeFilter)
      );
    }
  }, [activeFilter]);

  const getCategoryCount = (category: string) => {
    if (category === "all") return mockCertifications.length;
    return mockCertifications.filter((cert) => cert.category === category).length;
  };

  const stats = [
  { icon: "AcademicCapIcon", value: "1+", label: "Certifications", color: "accent" },
  { icon: "BuildingLibraryIcon", value: "1", label: "Institutions", color: "primary" },
  { icon: "SparklesIcon", value: "2025", label: "Latest Year", color: "success" }];


  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="w-full px-6 lg:px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="h-32 bg-muted rounded animate-pulse mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[1, 2, 3].map((i) =>
              <div key={i} className="h-24 bg-muted rounded animate-pulse" />
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) =>
              <div key={i} className="h-96 bg-muted rounded animate-pulse" />
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="w-full px-6 lg:px-12 py-16 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/30">
              <Icon name="ShieldCheckIcon" size={20} className="text-accent" />
              <span className="text-accent font-semibold text-sm">Professional Credentials</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Certification <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Gallery</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              A comprehensive showcase of verified professional certifications demonstrating continuous learning, technical expertise, and commitment to staying current with industry best practices and emerging technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full px-6 lg:px-12 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) =>
            <StatsCard key={index} {...stat} />
            )}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="w-full px-6 lg:px-12 py-8 sticky top-20 bg-background/95 backdrop-blur-md z-40 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Browse Certifications</h2>
            <div className="flex items-center space-x-2 text-text-secondary">
              <Icon name="FunnelIcon" size={20} />
              <span className="text-sm">Filter by category</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map((category) =>
            <FilterButton
              key={category.value}
              label={category.label}
              isActive={activeFilter === category.value}
              onClick={() => setActiveFilter(category.value)}
              count={getCategoryCount(category.value)} />

            )}
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="w-full px-6 lg:px-12 py-16">
        <div className="max-w-7xl mx-auto">
          {filteredCertifications.length > 0 ?
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCertifications.map((certification) =>
            <CertificationCard key={certification.id} certification={certification} />
            )}
            </div> :

          <div className="text-center py-16">
              <Icon name="FolderOpenIcon" size={64} className="text-muted mx-auto mb-4" />
              <p className="text-text-secondary text-lg">No certifications found in this category.</p>
            </div>
          }
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-6 lg:px-12 py-16 border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Continuous Learning Journey
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              These certifications represent my commitment to staying at the forefront of technology. Each credential validates practical skills and deep understanding of modern development practices.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/project-showcase"
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-brand transition-all duration-300 flex items-center space-x-2">

              <span>View Projects</span>
              <Icon name="ArrowRightIcon" size={18} />
            </a>
            <a
              href="/hero-landing-zone#contact"
              className="px-8 py-4 bg-surface text-white font-semibold rounded-lg border border-brand hover:border-brand-hover hover:shadow-brand transition-all duration-300 flex items-center space-x-2">

              <Icon name="EnvelopeIcon" size={18} />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
      </section>
    </div>);

}