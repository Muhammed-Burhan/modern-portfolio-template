export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  avatar: string;
  location: string;
  email: string;
  phone: string;
  social: {
    github: string;
    linkedin: string;
    twitter: string;
    dribbble: string;
  };
}

export interface HeroSection {
  greeting: string;
  name: string;
  description: string;
  ctaButtons: Array<{
    text: string;
    link: string;
    primary: boolean;
  }>;
}

export interface AboutSection {
  title: string;
  description: string;
  highlights: Array<{
    title: string;
    description: string;
  }>;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  achievements: string[];
}

export interface Skill {
  name: string;
  level: number;
  color: string;
}

export interface SkillCategory {
  name: string;
  items: Skill[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  category: string;
}

export interface ContactSection {
  title: string;
  description: string;
  email: string;
  form: {
    fields: Array<{
      name: string;
      label: string;
      type: string;
      required: boolean;
      placeholder: string;
    }>;
    submitText: string;
  };
}

export interface NavigationItem {
  name: string;
  href: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  hero: HeroSection;
  about: AboutSection;
  experience: Experience[];
  skills: {
    categories: SkillCategory[];
  };
  projects: Project[];
  contact: ContactSection;
  navigation: NavigationItem[];
}