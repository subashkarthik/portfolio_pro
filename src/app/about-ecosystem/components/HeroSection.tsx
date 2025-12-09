'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  profile: {
    name: string;
    tagline: string;
    image: string;
    alt: string;
  };
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <section className="relative py-20 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-shift opacity-10" />
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="h-16 bg-surface/50 rounded-lg animate-pulse" />
              <div className="h-8 bg-surface/50 rounded-lg animate-pulse w-3/4" />
              <div className="h-24 bg-surface/50 rounded-lg animate-pulse" />
            </div>
            <div className="relative">
              <div className="w-full aspect-square bg-surface/50 rounded-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-shift opacity-10" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-full">
              <span className="text-accent font-semibold text-sm">About Me</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
              {profile.name}
            </h1>
            
            <p className="text-xl lg:text-2xl text-accent font-medium">
              {profile.tagline}
            </p>
            
            <p className="text-lg text-text-secondary leading-relaxed">
              Transforming complex problems into elegant digital solutions through innovative full-stack development and user-centric design thinking.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />
            <div className="relative bg-surface/50 backdrop-blur-sm border border-brand rounded-2xl p-2 shadow-brand">
              <div className="relative w-full aspect-square rounded-xl overflow-hidden">
                <AppImage
                  src={profile.image}
                  alt={profile.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}