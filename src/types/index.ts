export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  headline: string;
  introduction: string;
  headshotPath: string;
  websiteUrl: string;
  email?: string;
  github?: string;
  linkedin?: string;
  resumePath?: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  dates?: string;
  location?: string;
  overview: string;
  responsibilities: string[];
  skills: string[];
  logoPath?: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  keyContributions: string[];
  technologies: string[];
  screenshotPath?: string;
  links: {
    label: string;
    url: string;
  }[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  logoPath?: string;
  screenshotPath?: string;
  linkUrl?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  field?: string;
  institution: string;
  graduationDate?: string;
  honors?: string;
  logoPath?: string;
  websiteUrl?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}
