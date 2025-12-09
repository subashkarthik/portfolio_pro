'use client';

import { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import StorySection from './StorySection';
import PhilosophySection from './PhilosophySection';
import ValuesSection from './ValuesSection';
import StatsSection from './StatsSection';
import CredentialsSection from './CredentialSection';

interface Profile {
  name: string;
  tagline: string;
  image: string;
  alt: string;
}

interface Story {
  title: string;
  paragraphs: string[];
}

interface Philosophy {
  icon: string;
  title: string;
  description: string;
}

interface Value {
  icon: string;
  title: string;
  description: string;
}

interface Stat {
  number: string;
  label: string;
  suffix: string;
}

interface Credential {
  icon: string;
  title: string;
  issuer: string;
  year: string;
  verificationUrl: string;
}

export default function AboutInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const profile: Profile = {
    name: "Subash Karthikeyan",
    tagline: "Full Stack Developer & Digital Architect",
    image: "/assets/profile-pic.jpg",
    alt: "Professional headshot of Subash Karthikeyan"
  };

  const story: Story = {
    title: "My Journey",
    paragraphs: [
    "My journey into software development began with a simple curiosity about how websites work. What started as tinkering with HTML and CSS evolved into a deep passion for creating meaningful digital experiences. I am currently pursuing my B.Tech in Information Technology, where I discovered the perfect intersection of creativity and logic that defines modern web development.",
    "I've had the privilege of working on various projects, from innovative hackathon solutions to academic projects. Each project has been an opportunity to push boundaries, learn new technologies, and solve complex problems. I've built everything from responsive web applications to data science models, always focusing on user experience and code quality.",
    "What drives me is the belief that technology should empower people, not complicate their lives. I approach every project with empathy for end-users and respect for the craft of development. Whether I'm architecting a scalable backend system or fine-tuning a pixel-perfect frontend, I'm committed to delivering solutions that are both technically excellent and genuinely useful."]

  };

  const philosophies: Philosophy[] = [
  {
    icon: "LightBulbIcon",
    title: "Innovation Through Simplicity",
    description: "The best solutions are often the simplest. I believe in cutting through complexity to find elegant, maintainable approaches that stand the test of time."
  },
  {
    icon: "UserGroupIcon",
    title: "User-Centric Development",
    description: "Technology exists to serve people. Every line of code I write is guided by empathy for the humans who will interact with it."
  },
  {
    icon: "AcademicCapIcon",
    title: "Continuous Learning",
    description: "The tech landscape evolves rapidly. I'm committed to staying current through constant learning, experimentation, and knowledge sharing."
  },
  {
    icon: "PuzzlePieceIcon",
    title: "Collaborative Problem-Solving",
    description: "The best solutions emerge from diverse perspectives. I thrive in collaborative environments where ideas are challenged and refined."
  },
  {
    icon: "ShieldCheckIcon",
    title: "Quality Over Speed",
    description: "While I value efficiency, I never compromise on code quality, security, or accessibility. Sustainable development requires solid foundations."
  },
  {
    icon: "SparklesIcon",
    title: "Attention to Detail",
    description: "Excellence lives in the details. From semantic HTML to optimized algorithms, I believe every aspect of development deserves careful consideration."
  }];


  const values: Value[] = [
  {
    icon: "HandRaisedIcon",
    title: "Integrity & Transparency",
    description: "I believe in honest communication, realistic timelines, and transparent processes. Trust is built through consistent reliability and open dialogue."
  },
  {
    icon: "HeartIcon",
    title: "Passion for Craft",
    description: "Development isn't just a job—it's a craft I'm passionate about perfecting. I take pride in writing clean, efficient, and maintainable code."
  },
  {
    icon: "ScaleIcon",
    title: "Balance & Sustainability",
    description: "Great work requires balance. I advocate for sustainable development practices that prevent burnout and promote long-term productivity."
  },
  {
    icon: "GlobeAltIcon",
    title: "Inclusive Design",
    description: "Technology should be accessible to everyone. I'm committed to building inclusive experiences that work for users of all abilities and backgrounds."
  }];


  const stats: Stat[] = [
  { number: "2", label: "Projects Completed", suffix: "+" },
  { number: "1", label: "Years Experience", suffix: "+" },
  { number: "7", label: "Technologies Mastered", suffix: "+" },
  { number: "100", label: "Client Satisfaction", suffix: "%" }];


  const credentials: Credential[] = [
  {
    icon: "TrophyIcon",
    title: "DataScience NM Hackathon - Top 100",
    issuer: "Oracle",
    year: "2025",
    verificationUrl: "#"
  }];


  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-screen flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-text-secondary">Loading content...</p>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <HeroSection profile={profile} />
      <StorySection story={story} />
      <PhilosophySection philosophies={philosophies} />
      <ValuesSection values={values} />
      <StatsSection stats={stats} />
      <CredentialsSection credentials={credentials} />
    </div>);

}