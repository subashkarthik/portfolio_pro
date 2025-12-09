'use client';

import { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface CertificationCardProps {
  certification: {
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
  };
}

export default function CertificationCard({ certification }: CertificationCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useState(() => {
    setIsHydrated(true);
  });

  if (!isHydrated) {
    return (
      <div className="bg-surface rounded-xl border border-brand overflow-hidden h-[400px]">
        <div className="relative h-48 bg-muted animate-pulse" />
        <div className="p-6 space-y-4">
          <div className="h-6 bg-muted rounded animate-pulse" />
          <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
          <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative h-[400px] cursor-pointer group perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden">
          <div className="bg-surface rounded-xl border border-brand overflow-hidden h-full transition-all duration-300 hover:border-brand-hover hover:shadow-brand">
            <div className="relative h-48 overflow-hidden">
              <AppImage
                src={certification.image}
                alt={certification.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full border border-accent/30">
                    Verified
                  </span>
                  <Icon
                    name="CheckBadgeIcon"
                    size={24}
                    className="text-accent"
                    variant="solid"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                  {certification.title}
                </h3>
                <p className="text-text-secondary text-sm font-medium">
                  {certification.issuer}
                </p>
              </div>

              <div className="flex items-center space-x-2 text-text-secondary text-sm">
                <Icon name="CalendarIcon" size={16} />
                <span>{certification.date}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {certification.skills.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/30"
                  >
                    {skill}
                  </span>
                ))}
                {certification.skills.length > 3 && (
                  <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded">
                    +{certification.skills.length - 3} more
                  </span>
                )}
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-text-secondary flex items-center space-x-1">
                  <Icon name="InformationCircleIcon" size={14} />
                  <span>Click to view details</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className="bg-surface rounded-xl border border-brand-hover overflow-hidden h-full p-6 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-bold text-white line-clamp-2">
                {certification.title}
              </h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                className="text-text-secondary hover:text-white transition-colors"
              >
                <Icon name="XMarkIcon" size={20} />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto">
              <div>
                <p className="text-sm text-text-secondary mb-2">Description</p>
                <p className="text-sm text-white leading-relaxed">
                  {certification.description}
                </p>
              </div>

              <div>
                <p className="text-sm text-text-secondary mb-2">Skills Covered</p>
                <div className="flex flex-wrap gap-2">
                  {certification.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-text-secondary mb-2">Credential ID</p>
                <p className="text-xs text-white font-mono bg-muted px-3 py-2 rounded">
                  {certification.credentialId}
                </p>
              </div>
            </div>

            <a
              href={certification.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mt-4 w-full px-4 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-brand transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Icon name="ShieldCheckIcon" size={18} />
              <span>Verify Credential</span>
              <Icon name="ArrowTopRightOnSquareIcon" size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}