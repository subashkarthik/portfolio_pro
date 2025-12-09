'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const FooterSection = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentYear, setCurrentYear] = useState(2025);

  useEffect(() => {
    setIsHydrated(true);
    setCurrentYear(new Date().getFullYear());
  }, []);

  const quickLinks = [
    { label: 'Home', href: '/hero-landing-zone' },
    { label: 'About', href: '/about-ecosystem' },
    { label: 'Skills', href: '/skills-observatory' },
    { label: 'Projects', href: '/project-showcase' },
  ];

  const resources = [
    { label: 'Certifications', href: '/certification-gallery' },
    { label: 'Education', href: '/education-timeline' },
    { label: 'Resume', href: '/assets/Resume.pdf' },
  ];

  const socialLinks = [
    { name: 'GitHub', icon: 'CodeBracketIcon', url: 'https://github.com' },
    { name: 'LinkedIn', icon: 'BriefcaseIcon', url: 'https://linkedin.com' },
    { name: 'Twitter', icon: 'ChatBubbleLeftRightIcon', url: 'https://twitter.com' },
    { name: 'Email', icon: 'EnvelopeIcon', url: 'mailto:subashkarthikeyan31@gmail.com' },
  ];

  return (
    <footer className="relative bg-surface border-t border-brand">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,212,255,0.05),transparent_50%)]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <Link href="/hero-landing-zone" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full group-hover:bg-accent/30 transition-all duration-300" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl font-mono">S</span>
                </div>
              </div>
              <div>
                <span className="text-xl font-bold text-white">SUBASH</span>
              </div>
            </Link>
            <p className="text-text-secondary leading-relaxed">
              Crafting exceptional digital experiences through clean code and innovative solutions.
            </p>
            <div className="flex items-center space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-background/50 border border-border rounded-lg text-text-secondary hover:text-accent hover:border-brand-hover transition-all duration-300"
                  aria-label={social.name}
                >
                  <Icon name={social.icon as any} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-accent transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <Icon
                      name="ChevronRightIcon"
                      size={16}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('/assets') ? (
                    <a
                      href={link.href}
                      download
                      className="text-text-secondary hover:text-accent transition-colors duration-300 flex items-center space-x-2 group"
                    >
                      <Icon
                        name="ChevronRightIcon"
                        size={16}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      <span>{link.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-accent transition-colors duration-300 flex items-center space-x-2 group"
                    >
                      <Icon
                        name="ChevronRightIcon"
                        size={16}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      <span>{link.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-text-secondary">
                <Icon name="EnvelopeIcon" size={18} className="mt-1 flex-shrink-0" />
                <a href="mailto:subashkarthikeyan31@gmail.com" className="hover:text-accent transition-colors">
                  subashkarthikeyan31@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3 text-text-secondary">
                <Icon name="MapPinIcon" size={18} className="mt-1 flex-shrink-0" />
                <span>Cuddalore, Panruti</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-text-secondary text-sm">
              {isHydrated ? (
                <>© {currentYear} SUBASH. All rights reserved.</>
              ) : (
                <>© 2025 SUBASH. All rights reserved.</>
              )}
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;