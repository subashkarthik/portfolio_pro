'use client';

import { useState, useEffect } from 'react';

import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Role {
  title: string;
  color: string;
}

const HeroContent = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles: Role[] = [
  { title: 'Full Stack Developer', color: 'text-accent' },
  { title: 'UI/UX Architect', color: 'text-primary' },
  { title: 'Cloud Solutions Expert', color: 'text-brand-electric' },
  { title: 'Performance Optimizer', color: 'text-brand-teal' }];


  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const currentRole = roles[currentRoleIndex].title;
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseDuration = isDeleting ? 500 : 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentRole) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayedText(
          isDeleting ?
          currentRole.substring(0, displayedText.length - 1) :
          currentRole.substring(0, displayedText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex, isHydrated]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stats = [
  { value: '2+', label: 'Projects Delivered', icon: 'RocketLaunchIcon' },
  { value: '7+', label: 'Technologies Mastered', icon: 'CodeBracketIcon' },
  { value: '1+', label: 'Years Experience', icon: 'ClockIcon' },
  { value: '100%', label: 'Client Satisfaction', icon: 'StarIcon' }];


  const socialLinks = [
  { name: 'GitHub', icon: 'CodeBracketIcon', url: 'https://github.com', color: 'hover:text-white' },
  { name: 'LinkedIn', icon: 'BriefcaseIcon', url: 'https://linkedin.com', color: 'hover:text-primary' },
  { name: 'Twitter', icon: 'ChatBubbleLeftRightIcon', url: 'https://twitter.com', color: 'hover:text-accent' },
  { name: 'Email', icon: 'EnvelopeIcon', url: 'mailto:subashkarthikeyan31@gmail.com', color: 'hover:text-brand-electric' }];


  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-electric/5 rounded-full blur-3xl" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,212,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,212,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-sm font-medium text-accent">Available for Hire</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
                Subash<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">.K</span>
              </h1>

              <div className="flex items-center space-x-3 text-2xl lg:text-3xl font-bold">
                <span className={`${roles[currentRoleIndex].color} min-w-[300px]`}>
                  {displayedText}
                  <span className="animate-pulse">|</span>
                </span>
              </div>

              <p className="text-lg text-text-secondary leading-relaxed max-w-xl">
                Crafting exceptional digital experiences through clean code, innovative solutions, and user-centric design. Transforming complex problems into elegant, scalable applications that drive business growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="group px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-brand transform hover:scale-105 transition-all duration-300 flex items-center space-x-2">

                <span>Let's Work Together</span>
                <Icon name="ArrowRightIcon" size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="/assets/Resume.pdf"
                download
                className="px-8 py-4 bg-surface/50 border border-brand text-white font-semibold rounded-lg hover:bg-surface hover:border-brand-hover transform hover:scale-105 transition-all duration-300 flex items-center space-x-2">

                <Icon name="ArrowDownTrayIcon" size={20} />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex items-center space-x-6 pt-4">
              {socialLinks.map((social) =>
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 bg-surface/30 border border-border rounded-lg ${social.color} transition-all duration-300 transform hover:scale-110 hover:border-brand-hover`}
                aria-label={social.name}>

                  <Icon name={social.icon as any} size={20} />
                </a>
              )}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
            <div className="relative bg-surface/30 backdrop-blur-sm border border-brand rounded-2xl p-8 shadow-brand">
              <div className="aspect-square rounded-xl overflow-hidden mb-6 border-2 border-brand-electric/30">
                <AppImage
                  src="/assets/profile-pic.jpg"
                  alt="Professional headshot of Subash Karthikeyan"
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-background/50 border border-border rounded-lg p-4 hover:border-brand-hover transition-all duration-300 group">

                    <div className="flex items-center space-x-2 mb-2">
                      <Icon
                      name={stat.icon as any}
                      size={20}
                      className="text-accent group-hover:text-primary transition-colors" />

                      <span className="text-2xl font-bold text-white">{stat.value}</span>
                    </div>
                    <p className="text-sm text-text-secondary">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
          { name: 'React', logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d3face82-1764655537308.png", alt: 'React JavaScript library logo with blue atom symbol' },
          { name: 'Node.js', logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1801868b5-1764675849904.png", alt: 'Node.js runtime logo with green hexagon design' },
          { name: 'TypeScript', logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1c828b0a4-1764655537527.png", alt: 'TypeScript programming language logo with blue TS letters' },
          { name: 'AWS', logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1815fd195-1764675850118.png", alt: 'Amazon Web Services cloud platform logo with orange smile arrow' }].
          map((tech, index) =>
          <div
            key={index}
            className="flex flex-col items-center space-y-3 p-6 bg-surface/20 border border-border rounded-lg hover:border-brand-hover hover:bg-surface/40 transition-all duration-300 group">

              <div className="w-16 h-16 flex items-center justify-center">
                <AppImage
                src={tech.logo}
                alt={tech.alt}
                className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity filter grayscale group-hover:grayscale-0" />

              </div>
              <span className="text-sm font-medium text-text-secondary group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </div>
          )}
        </div>

        <div className="mt-16 flex justify-center">
          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center space-y-2 text-text-secondary hover:text-accent transition-colors duration-300 group"
            aria-label="Scroll to about section">

            <span className="text-sm font-medium">Explore More</span>
            <Icon
              name="ChevronDownIcon"
              size={24}
              className="animate-bounce group-hover:text-accent" />

          </button>
        </div>
      </div>
    </div>);

};

export default HeroContent;