export interface PersonalInfo {
  name: string;
  tagline: string;
  introduction: string;
  email: string;
  phone: string;
  linkedin: string;
  location: string;
}

export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  achievements: string[];
  type: 'professional' | 'leadership' | 'education';
  featured?: boolean;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  location: string;
  graduationDate: string;
  gpa?: string;
  honors?: string[];
  additional?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Skill {
  name: string;
  category: 'technical' | 'business' | 'creative';
  level?: number;
}

export interface Interest {
  name: string;
  icon: string; // lucide-react icon name
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  heroImage: string;
  featured: boolean;
  year: string;
  company?: string;
  sections: CaseStudySection[];
  outcomes?: string[];
  tags: string[];
}

export interface CaseStudySection {
  type: 'text' | 'image' | 'split' | 'quote' | 'metrics' | 'list';
  title?: string;
  content?: string;
  image?: string;
  imageAlt?: string;
  metrics?: Stat[];
  quote?: string;
  quoteAuthor?: string;
  items?: string[];
}
