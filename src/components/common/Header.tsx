'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
}

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navigationItems: NavigationItem[] = [
    { label: 'Home', href: '/hero-landing-zone', icon: 'HomeIcon' },
    { label: 'About', href: '/about-ecosystem', icon: 'UserIcon' },
    { label: 'Skills', href: '/skills-observatory', icon: 'CodeBracketIcon' },
    { label: 'Projects', href: '/project-showcase', icon: 'RocketLaunchIcon' },
  ];

  const moreItems: NavigationItem[] = [
    { label: 'Certifications', href: '/certification-gallery', icon: 'AcademicCapIcon' },
    { label: 'Education', href: '/education-timeline', icon: 'BookOpenIcon' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => pathname === href;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-brand border-b border-brand'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <Link
              href="/hero-landing-zone"
              className="flex items-center space-x-3 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full group-hover:bg-accent/30 transition-all duration-300" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl font-mono">S</span>
                </div>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                  SUBASH
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
                    isActive(item.href)
                      ? 'text-accent' :'text-text-secondary hover:text-white'
                  }`}
                >
                  {isActive(item.href) && (
                    <span className="absolute inset-0 bg-accent/10 rounded-lg border border-accent/30" />
                  )}
                  <span className="relative flex items-center space-x-2">
                    {item.icon && (
                      <Icon
                        name={item.icon as any}
                        size={18}
                        className="opacity-70 group-hover:opacity-100 transition-opacity"
                      />
                    )}
                    <span>{item.label}</span>
                  </span>
                </Link>
              ))}

              <div className="relative group">
                <button className="px-4 py-2 rounded-lg font-medium text-text-secondary hover:text-white transition-all duration-300 flex items-center space-x-2">
                  <span>More</span>
                  <Icon name="ChevronDownIcon" size={16} />
                </button>
                <div className="absolute top-full right-0 mt-2 w-56 bg-surface/95 backdrop-blur-md rounded-lg shadow-brand border border-brand opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden">
                  {moreItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center space-x-3 px-4 py-3 transition-all duration-300 ${
                        isActive(item.href)
                          ? 'bg-accent/10 text-accent border-l-2 border-accent' :'text-text-secondary hover:bg-accent/5 hover:text-white'
                      }`}
                    >
                      {item.icon && (
                        <Icon name={item.icon as any} size={18} />
                      )}
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            <div className="hidden lg:flex items-center space-x-4">
              <Link
                href="/hero-landing-zone#contact"
                className="px-6 py-2.5 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-brand transform hover:scale-105 transition-all duration-300 animation-pulse-subtle"
              >
                Let's Connect
              </Link>
            </div>

            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-white hover:bg-surface/50 transition-all duration-300"
              aria-label="Toggle mobile menu"
            >
              <Icon
                name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
                size={24}
              />
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-background/95 backdrop-blur-md"
            onClick={toggleMobileMenu}
          />
          <nav className="absolute top-20 left-0 right-0 bg-surface/95 backdrop-blur-md border-b border-brand shadow-brand max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="px-6 py-4 space-y-1">
              {[...navigationItems, ...moreItems].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={toggleMobileMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isActive(item.href)
                      ? 'bg-accent/10 text-accent border-l-2 border-accent' :'text-text-secondary hover:bg-accent/5 hover:text-white'
                  }`}
                >
                  {item.icon && (
                    <Icon name={item.icon as any} size={20} />
                  )}
                  <span>{item.label}</span>
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-border">
                <Link
                  href="/hero-landing-zone#contact"
                  onClick={toggleMobileMenu}
                  className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-brand transition-all duration-300"
                >
                  Let's Connect
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;