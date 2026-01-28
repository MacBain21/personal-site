import {
  PersonalInfo,
  Stat,
  Experience,
  Education,
  Certification,
  Skill,
  Interest,
} from './types';

export const personalInfo: PersonalInfo = {
  name: 'Devin MacBain',
  tagline: 'Marketing | B2B Research | Content & Video',
  introduction:
    "I'm a marketing professional who bridges analytical rigor with creative storytelling. My background spans B2B tech research, clean energy sales, and entrepreneurial leadership—each role sharpening my ability to understand audiences, craft compelling narratives, and drive measurable impact.",
  email: 'devin.macbain@gmail.com',
  phone: '617.833.2705',
  linkedin: 'linkedin.com/in/devinmacbain/',
  location: 'Vermont / Boston Area',
};

export const stats: Stat[] = [
  {
    value: '90',
    label: 'Households enrolled monthly',
    suffix: '+',
  },
  {
    value: '18,000',
    label: 'kWh clean energy adopted',
    suffix: '+',
  },
  {
    value: '100',
    label: 'Target accounts researched',
    suffix: '+',
  },
  {
    value: '$50,000',
    label: 'Budget managed',
    suffix: '+',
  },
];

export const experiences: Experience[] = [
  {
    id: 'highbridge-concierge',
    company: 'Highbridge Concierge',
    title: 'Concierge',
    location: 'Burlington, VT',
    startDate: 'May 2025',
    endDate: 'Present',
    current: true,
    type: 'professional',
    featured: true,
    description:
      'Providing premium residential front desk operations and guest services for a luxury apartment community.',
    achievements: [
      'Manage resident relations, guest check-ins, and package coordination',
      'Coordinate with maintenance and property management teams',
      'Deliver exceptional customer service in a high-touch environment',
      'Handle administrative duties and resident communications',
    ],
  },
  {
    id: 'royalty-renewables',
    company: 'Royalty Renewables',
    title: 'Clean Energy Sales Representative',
    location: 'Burlington, VT',
    startDate: 'June 2024',
    endDate: 'August 2024',
    current: false,
    type: 'professional',
    featured: true,
    description:
      'Drove residential solar adoption through personalized outreach and consultative selling.',
    achievements: [
      'Enrolled 90+ households per month in clean energy programs',
      'Facilitated adoption of 18,000+ kWh of clean energy monthly',
      'Managed leads and customer relationships in CRM system',
      'Conducted educational presentations on renewable energy benefits',
      'Achieved top-tier performance metrics through relationship-based selling',
    ],
  },
  {
    id: 'waterfield-tech',
    company: 'Waterfield Tech',
    title: 'Marketing & Customer Engagement Specialist',
    location: 'Burlington, VT',
    startDate: 'November 2023',
    endDate: 'January 2025',
    current: false,
    type: 'professional',
    featured: true,
    description:
      'Led research-driven marketing initiatives for a B2B SaaS company, utilizing AI tools and market intelligence.',
    achievements: [
      'Conducted GPT-assisted research to identify and qualify 100+ target companies and decision-makers',
      'Developed tailored outbound messaging strategies based on company profiles and competitive analysis',
      'Supported multi-channel marketing campaigns with market and competitive research',
      'Leveraged tools including SparkToro, Google Trends, Dynamics 365, ZoomInfo, and LinkedIn Sales Navigator',
      'Synthesized complex market data into actionable insights for sales and marketing teams',
    ],
  },
  {
    id: 'vermont-pitch-challenge',
    company: 'Vermont Pitch Challenge',
    title: 'Spring Pitch Analyst',
    location: 'Burlington, VT',
    startDate: 'February 2024',
    endDate: 'April 2024',
    current: false,
    type: 'professional',
    featured: false,
    description:
      'Evaluated startup pitches and provided feedback for University of Vermont entrepreneurship competition.',
    achievements: [
      'Analyzed business models and pitch presentations from student entrepreneurs',
      'Provided constructive feedback on market opportunity and presentation quality',
      'Contributed to selection process for finalists and prize allocation',
    ],
  },
];

export const leadership: Experience[] = [
  {
    id: 'kappa-sigma-president',
    company: 'Kappa Sigma Fraternity',
    title: 'President & Vice President',
    location: 'University of Vermont',
    startDate: 'January 2023',
    endDate: 'December 2024',
    current: false,
    type: 'leadership',
    featured: true,
    description:
      'Led 80+ member organization through strategic planning, financial management, and community engagement.',
    achievements: [
      'Oversaw all chapter operations and executive board leadership for 80+ members',
      'Allocated and managed $50,000+ annual operating budget',
      'Led judiciary processes and standards board for member conduct',
      'Coordinated philanthropic initiatives raising $25,000+ for cancer research',
      'Strengthened chapter culture through strategic planning and member development',
    ],
  },
  {
    id: 'entrepreneurship-club',
    company: 'Entrepreneurship Club',
    title: 'Treasurer & VP of Marketing',
    location: 'University of Vermont',
    startDate: 'September 2022',
    endDate: 'May 2024',
    current: false,
    type: 'leadership',
    featured: true,
    description:
      "Managed finances and marketing for UVM's premier student entrepreneurship organization.",
    achievements: [
      'Managed $16,000+ annual budget including expense tracking and event funding',
      'Created and distributed weekly email newsletter to 300+ members',
      'Developed social media content strategy for Instagram and LinkedIn',
      'Promoted speaker events, workshops, and networking opportunities',
      'Increased engagement through targeted content and consistent communication',
    ],
  },
];

export const education: Education = {
  institution: 'University of Vermont',
  degree: 'B.S. Business Administration',
  field: 'Marketing concentration, Entrepreneurship theme, Psychology Minor',
  location: 'Burlington, VT',
  graduationDate: 'May 2025',
  gpa: '3.47',
  honors: ["Dean's List: Fall 2022, Fall 2024, Spring 2025"],
  additional: ['Grossman School of Business'],
};

export const certifications: Certification[] = [
  {
    name: 'HubSpot Digital Marketing',
    issuer: 'HubSpot Academy',
    date: '2024',
  },
];

export const skills: Skill[] = [
  // Creative
  { name: 'Short-form Video Editing', category: 'creative' },
  { name: 'Adobe Premiere Pro', category: 'creative' },
  { name: 'CapCut', category: 'creative' },
  { name: 'Photography', category: 'creative' },
  { name: 'Videography', category: 'creative' },
  { name: 'Adobe Creative Suite', category: 'creative' },
  { name: 'Content Strategy', category: 'creative' },
  { name: 'Social Media Content', category: 'creative' },

  // Business & Marketing
  { name: 'B2B Research', category: 'business' },
  { name: 'Market Research', category: 'business' },
  { name: 'Competitive Analysis', category: 'business' },
  { name: 'Multi-Channel Campaigns', category: 'business' },
  { name: 'Outbound Messaging', category: 'business' },
  { name: 'Lead Generation', category: 'business' },
  { name: 'CRM Management', category: 'business' },
  { name: 'Paid Media Analytics', category: 'business' },
  { name: 'Project Management', category: 'business' },

  // Technical
  { name: 'SparkToro', category: 'technical' },
  { name: 'Google Trends', category: 'technical' },
  { name: 'Dynamics 365', category: 'technical' },
  { name: 'ZoomInfo', category: 'technical' },
  { name: 'LinkedIn Sales Navigator', category: 'technical' },
  { name: 'HubSpot', category: 'technical' },
  { name: 'Microsoft Office Suite', category: 'technical' },
  { name: 'AI-Assisted Research (ChatGPT)', category: 'technical' },
  { name: 'AI-Assisted Software Development', category: 'technical' },
  { name: 'Yardi Concierge', category: 'technical' },
  { name: 'Building Link', category: 'technical' },
];

export const interests: Interest[] = [
  { name: 'Fitness & Health', icon: 'Dumbbell' },
  { name: 'Photography', icon: 'Camera' },
  { name: 'Videography', icon: 'Video' },
  { name: 'Cooking', icon: 'ChefHat' },
  { name: 'Pickleball', icon: 'Trophy' },
  { name: 'Christopher Nolan Films', icon: 'Film' },
  { name: 'Volkswagens', icon: 'Car' },
];
