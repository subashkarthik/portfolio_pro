'use client';

import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const AboutSection = () => {
  const highlights = [
  {
    icon: 'SparklesIcon',
    title: 'Innovation Driven',
    description: 'Constantly exploring cutting-edge technologies and methodologies to deliver future-proof solutions.'
  },
  {
    icon: 'UserGroupIcon',
    title: 'Collaborative Approach',
    description: 'Strong believer in agile methodologies and cross-functional team collaboration for optimal results.'
  },
  {
    icon: 'AcademicCapIcon',
    title: 'Continuous Learning',
    description: 'Committed to staying ahead of industry trends through certifications and hands-on experimentation.'
  },
  {
    icon: 'ChartBarIcon',
    title: 'Results Focused',
    description: 'Driven by measurable outcomes, user satisfaction, and business impact in every project.'
  }];


  const expertise = [
  'Full Stack Development',
  'Cloud Architecture',
  'DevOps & CI/CD',
  'Performance Optimization',
  'UI/UX Design',
  'Database Design'];


  return (
    <section id="about" className="relative py-20 lg:py-32 bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,212,255,0.05),transparent_50%)]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
            <Icon name="UserIcon" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">About Me</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            The Architect of{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Digital Excellence
            </span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Transforming ideas into reality through precision engineering and creative problem-solving. I am Subash Karthikeyan, a passionate developer.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-brand shadow-brand">
              <AppImage
                src="https://images.unsplash.com/photo-1621842362046-4395fdebe547"
                alt="Modern workspace setup with dual monitors displaying code, mechanical keyboard, and minimalist desk accessories in dark theme"
                className="w-full h-full object-cover" />

            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-text-secondary leading-relaxed">
              With over 5 years of experience in full-stack development, I specialize in building scalable, high-performance web applications that solve real-world problems. My journey in tech began with a fascination for how things work under the hood, which evolved into a passion for creating seamless digital experiences.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              I don't just write code—I architect solutions. Every project is an opportunity to blend technical expertise with creative vision, ensuring that the end product not only meets requirements but exceeds expectations. My approach balances cutting-edge technology with practical business needs.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              Beyond coding, I'm passionate about mentoring junior developers, contributing to open-source projects, and staying at the forefront of emerging technologies. I believe in continuous improvement, both in code quality and personal growth.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {expertise.map((skill, index) =>
              <span
                key={index}
                className="px-4 py-2 bg-surface/50 border border-brand text-accent text-sm font-medium rounded-lg hover:bg-surface hover:border-brand-hover transition-all duration-300">

                  {skill}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) =>
          <div
            key={index}
            className="bg-surface/30 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-brand-hover hover:bg-surface/50 transition-all duration-300 group">

              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Icon name={highlight.icon as any} size={24} className="text-accent" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{highlight.title}</h3>
              <p className="text-text-secondary leading-relaxed">{highlight.description}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default AboutSection;