'use client';

import { useState, useEffect } from 'react';

interface Stat {
  number: string;
  label: string;
  suffix: string;
}

interface StatCardProps {
  stat: Stat;
  index: number;
}

export default function StatCard({ stat, index }: StatCardProps) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="text-center p-6 bg-surface/30 rounded-xl border border-brand/50">
        <div className="h-12 bg-surface/50 rounded-lg animate-pulse mb-2" />
        <div className="h-6 bg-surface/50 rounded-lg animate-pulse" />
      </div>
    );
  }

  return (
    <div
      className="group text-center p-6 bg-surface/30 backdrop-blur-sm border border-brand/50 rounded-xl hover:border-accent transition-all duration-300 hover:shadow-brand"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative">
        <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
          {stat.number}{stat.suffix}
        </div>
        <div className="text-text-secondary font-medium">
          {stat.label}
        </div>
      </div>
    </div>
  );
}