import { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'b2b-targeting-waterfield',
    title: 'B2B Targeting & Personalized Outreach',
    category: 'Marketing Strategy',
    tagline: 'Leveraging AI and market intelligence to identify and engage high-value prospects',
    description:
      'Led research-driven prospecting initiative for B2B SaaS company, combining GPT-assisted analysis with traditional market research tools to build qualified pipeline.',
    heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    featured: true,
    year: '2023-2025',
    company: 'Waterfield Tech',
    tags: ['B2B Marketing', 'AI Research', 'Lead Generation', 'Market Intelligence'],
    sections: [
      {
        type: 'text',
        title: 'The Challenge',
        content:
          "Waterfield Tech needed to scale their outbound marketing efforts while maintaining message relevance and personalization. Traditional spray-and-pray approaches weren't working in their competitive B2B SaaS market. The company required a systematic approach to identify ideal customers, understand their pain points, and craft messaging that would resonate with decision-makers.",
      },
      {
        type: 'text',
        title: 'My Role',
        content:
          'As Marketing & Customer Engagement Specialist, I owned the research and targeting strategy. This included prospect identification, company profiling, competitive intelligence, and developing personalized messaging frameworks that sales could use for outreach.',
      },
      {
        type: 'list',
        title: 'What I Did',
        items: [
          'Researched and profiled 100+ target companies using ZoomInfo, LinkedIn Sales Navigator, and SparkToro',
          'Utilized ChatGPT to analyze company websites, recent news, and competitive positioning at scale',
          'Developed company-specific messaging angles based on industry trends and pain points',
          'Created detailed prospect profiles with decision-maker information and engagement strategies',
          'Synthesized market intelligence from Google Trends and industry reports to identify emerging opportunities',
          'Built repeatable research frameworks that could be scaled by other team members',
        ],
      },
      {
        type: 'metrics',
        metrics: [
          { value: '100', label: 'Companies Researched', suffix: '+' },
          { value: '3-5', label: 'Touch Points Per Prospect' },
          { value: '40', label: 'Average Research Time', suffix: '% reduced' },
        ],
      },
      {
        type: 'quote',
        quote:
          "The depth of research Devin provided gave our sales team confidence in every conversation. We weren't guessing—we knew exactly what mattered to each prospect.",
        quoteAuthor: 'Sales Team Lead, Waterfield Tech',
      },
      {
        type: 'text',
        title: 'Outcomes',
        content:
          'The research-driven approach significantly improved the quality of our pipeline. Sales conversations became more consultative and relevant, leading to higher engagement rates. The AI-assisted research process also created efficiency gains—what used to take hours of manual research could now be done in 30-40 minutes without sacrificing quality. Most importantly, we built a scalable system that new team members could adopt quickly.',
      },
      {
        type: 'text',
        title: "What I'd Improve Next Time",
        content:
          "If I were to approach this project again, I'd build a more robust tracking system to measure the correlation between research depth and conversion rates. I'd also experiment with account-based marketing tactics, clustering similar companies to create industry-specific campaigns rather than fully individual approaches. Finally, I'd invest earlier in CRM customization to better capture and surface the research insights we gathered.",
      },
    ],
    outcomes: [
      'Built qualified pipeline of 100+ target accounts',
      'Reduced research time by 40% through AI assistance',
      'Created repeatable frameworks for team scalability',
      'Improved message relevance and sales conversation quality',
    ],
  },
  {
    slug: 'multichannel-content-waterfield',
    title: 'Multi-Channel Content & Brand Consistency',
    category: 'Content Marketing',
    tagline: 'Building cohesive brand presence across email, social, and sales enablement',
    description:
      'Supported integrated marketing campaigns by developing content strategies that maintained brand voice while adapting to different channel requirements and audience contexts.',
    heroImage: 'https://images.unsplash.com/photo-1557838923-2985c318be48?w=1200&q=80',
    featured: true,
    year: '2023-2025',
    company: 'Waterfield Tech',
    tags: ['Content Strategy', 'Brand Consistency', 'Multi-Channel', 'Marketing Campaigns'],
    sections: [
      {
        type: 'text',
        title: 'The Challenge',
        content:
          "As Waterfield Tech's marketing efforts expanded across email, LinkedIn, and sales enablement materials, maintaining a consistent brand voice while optimizing for each channel became increasingly complex. Content often felt disjointed, and messaging wasn't reinforcing itself across touchpoints. We needed a strategy that balanced consistency with channel-specific best practices.",
      },
      {
        type: 'text',
        title: 'My Role',
        content:
          'I supported the marketing team in developing content strategies for campaigns, ensuring brand consistency, and adapting core messages for different channels. I also conducted competitive research to understand how other companies in our space were approaching multi-channel marketing.',
      },
      {
        type: 'list',
        title: 'What I Did',
        items: [
          'Analyzed competitor content strategies across email, LinkedIn, and website channels',
          'Developed content frameworks that maintained brand voice while adapting to platform conventions',
          'Created messaging hierarchies—core narrative, channel adaptations, and specific tactics',
          'Supported campaign planning by providing research on audience preferences and channel performance',
          'Collaborated with sales to ensure marketing messages aligned with front-line conversations',
          'Documented brand voice guidelines with practical examples for each channel',
        ],
      },
      {
        type: 'split',
        title: 'Research-Driven Approach',
        content:
          'Rather than relying on assumptions, I used Dynamics 365 and market intelligence tools to understand what content was resonating. I tracked engagement patterns, analyzed subject line performance, and identified which messages drove actual sales conversations. This data informed our content strategy and helped us double down on what was working.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        imageAlt: 'Data analysis and marketing metrics',
      },
      {
        type: 'text',
        title: 'Outcomes',
        content:
          'The multi-channel content strategy created more cohesive customer journeys. Prospects began encountering consistent messages across touchpoints, which reinforced our positioning and accelerated their understanding of our value proposition. The sales team appreciated having marketing content that aligned with their conversations, making handoffs smoother. We also built a more efficient content creation process—rather than starting from scratch for each channel, we had clear frameworks for adapting core messages.',
      },
      {
        type: 'text',
        title: "What I'd Improve Next Time",
        content:
          "I'd invest more time upfront in content attribution—understanding which specific pieces and channels were driving pipeline movement, not just engagement. I'd also push for more experimentation, testing bold content angles against our standard approaches. Finally, I'd create a formal content calendar that mapped campaigns to the customer journey, ensuring we were telling a progressive story rather than repeating the same message at every stage.",
      },
    ],
    outcomes: [
      'Established brand consistency across email, social, and sales content',
      'Created reusable content frameworks for efficient adaptation',
      'Improved sales-marketing alignment through shared messaging',
      'Built data-informed content strategies based on engagement patterns',
    ],
  },
  {
    slug: 'leadership-entrepreneurship-club',
    title: 'Leadership & Growth Marketing',
    category: 'Leadership & Community Building',
    tagline: 'Scaling student entrepreneurship community through strategic marketing and operations',
    description:
      'Led financial management and marketing initiatives for 300+ member entrepreneurship organization, driving engagement through multi-channel content and event promotion.',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80',
    featured: true,
    year: '2022-2024',
    company: 'UVM Entrepreneurship Club',
    tags: ['Leadership', 'Community Building', 'Content Marketing', 'Financial Management'],
    sections: [
      {
        type: 'text',
        title: 'The Challenge',
        content:
          "The UVM Entrepreneurship Club had strong programming—speaker events, workshops, pitch competitions—but struggled with consistent member engagement. Email open rates were declining, event attendance was inconsistent, and we weren't effectively communicating our value to new students. With a $16,000+ annual budget and 300+ members, we had resources but needed a clearer strategy to activate our community.",
      },
      {
        type: 'text',
        title: 'My Role',
        content:
          "As Treasurer and VP of Marketing, I wore two hats: managing the organization's finances and leading our marketing and communications efforts. This dual role gave me unique perspective on resource allocation—I could see exactly what was worth investing in and measure the ROI of our marketing initiatives.",
      },
      {
        type: 'list',
        title: 'What I Did - Marketing & Growth',
        items: [
          'Redesigned weekly newsletter with clearer structure, compelling storytelling, and stronger CTAs',
          'Developed Instagram content strategy focusing on member spotlights and event recaps',
          'Created promotional campaigns for signature events using multi-channel approach (email, social, word-of-mouth)',
          'Built relationships with campus media and other student organizations for cross-promotion',
          'Tracked engagement metrics and adjusted content strategy based on what resonated',
        ],
      },
      {
        type: 'list',
        title: 'What I Did - Financial Management',
        items: [
          'Managed $16,000+ annual budget including event funding, speaker fees, and operational expenses',
          'Implemented expense tracking system for better visibility into spending patterns',
          'Allocated resources strategically to highest-impact initiatives',
          'Reported financial status to executive board and university administration',
          'Negotiated with vendors and managed reimbursement processes',
        ],
      },
      {
        type: 'metrics',
        metrics: [
          { value: '$16,000', label: 'Annual Budget Managed', suffix: '+' },
          { value: '300', label: 'Active Members', suffix: '+' },
          { value: '52', label: 'Weekly Newsletters Distributed' },
        ],
      },
      {
        type: 'text',
        title: 'Outcomes',
        content:
          "The revamped marketing strategy led to measurably higher engagement—newsletter open rates improved, event attendance grew more consistent, and we saw increased participation in club initiatives. The financial management systems I built created transparency and helped leadership make data-informed decisions about resource allocation. Most importantly, we strengthened the club's reputation on campus as the go-to community for aspiring entrepreneurs.",
      },
      {
        type: 'text',
        title: "What I'd Improve Next Time",
        content:
          "I'd implement more sophisticated member segmentation—sending different content to first-years versus seniors, or aspiring founders versus those interested in working at startups. I'd also create a formal onboarding sequence for new members to help them understand club value and find their place in the community. Finally, I'd build a content bank of reusable templates and best practices to help future marketing leaders hit the ground running.",
      },
    ],
    outcomes: [
      'Increased member engagement through strategic content and communications',
      'Managed $16,000+ budget with transparent tracking and reporting',
      'Grew consistent event attendance and community participation',
      'Built scalable marketing systems for future leadership',
    ],
  },
  {
    slug: 'clean-energy-sales-royalty',
    title: 'Clean Energy Sales Success',
    category: 'Sales & Customer Education',
    tagline: 'Driving residential solar adoption through consultative selling and education',
    description:
      'Achieved top-tier sales performance through relationship-based selling, customer education, and strategic outreach in the residential clean energy market.',
    heroImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
    featured: false,
    year: '2024',
    company: 'Royalty Renewables',
    tags: ['Sales', 'Customer Education', 'Clean Energy', 'CRM'],
    sections: [
      {
        type: 'text',
        title: 'The Challenge',
        content:
          'Selling solar energy requires overcoming skepticism, explaining complex financial concepts, and building trust quickly. Many homeowners are interested in clean energy but overwhelmed by the options, unclear on costs, and hesitant to commit to major investments. Success required educating prospects while demonstrating genuine value.',
      },
      {
        type: 'text',
        title: 'My Role',
        content:
          'As a Clean Energy Sales Representative, I managed the full sales cycle—prospecting, education, consultation, and enrollment—while maintaining customer relationships in the CRM system.',
      },
      {
        type: 'list',
        title: 'What I Did',
        items: [
          'Conducted personalized outreach to homeowners, adapting messaging to their energy goals',
          'Delivered educational presentations explaining solar benefits, costs, and available incentives',
          'Built trust through consultative approach focused on customer needs over sales quotas',
          'Managed pipeline and customer touchpoints in CRM system',
          'Followed up consistently to answer questions and address concerns',
          'Achieved 90+ household enrollments per month through relationship-based selling',
        ],
      },
      {
        type: 'metrics',
        metrics: [
          { value: '90', label: 'Households Enrolled Monthly', suffix: '+' },
          { value: '18,000', label: 'kWh Clean Energy Monthly', suffix: '+' },
          { value: 'Top Tier', label: 'Performance Ranking' },
        ],
      },
      {
        type: 'text',
        title: 'Outcomes',
        content:
          "I consistently enrolled 90+ households per month, facilitating the adoption of over 18,000 kWh of clean energy monthly. More importantly, I built a reputation for integrity and customer service—many customers referred friends and family because they trusted the advice I'd provided. The role taught me how to translate complex value propositions into clear customer benefits.",
      },
      {
        type: 'text',
        title: "What I'd Improve Next Time",
        content:
          "I'd develop a more structured follow-up sequence with educational content that addressed common objections before they arose. I'd also track which messaging angles converted best for different customer segments (young families, retirees, etc.) to refine my pitch over time. Finally, I'd create case studies from satisfied customers to use as social proof in conversations with skeptical prospects.",
      },
    ],
    outcomes: [
      'Enrolled 90+ households monthly in clean energy programs',
      'Facilitated 18,000+ kWh of clean energy adoption per month',
      'Achieved top-tier sales performance through consultative approach',
      'Built strong referral base through customer trust and satisfaction',
    ],
  },
  {
    slug: 'kappa-sigma-leadership',
    title: 'Fraternity Leadership & Operations',
    category: 'Leadership & Financial Management',
    tagline: 'Leading 80+ member organization through strategic planning and budget allocation',
    description:
      'Served as President and Vice President, overseeing chapter operations, managing $50,000+ annual budget, and strengthening organizational culture.',
    heroImage: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&q=80',
    featured: false,
    year: '2023-2024',
    company: 'Kappa Sigma Fraternity',
    tags: ['Leadership', 'Budget Management', 'Operations', 'Team Building'],
    sections: [
      {
        type: 'text',
        title: 'The Challenge',
        content:
          'Leading a fraternity of 80+ members requires balancing competing priorities—maintaining strong culture, managing significant budgets, upholding standards, coordinating events, and navigating university relations. The role demands strategic thinking, financial discipline, and interpersonal skills—all while managing an entirely volunteer team.',
      },
      {
        type: 'text',
        title: 'My Role',
        content:
          'As President and Vice President across two years, I led the executive board, oversaw all chapter operations, managed the annual budget, directed standards and judiciary processes, and represented the chapter to the university and national organization.',
      },
      {
        type: 'list',
        title: 'What I Did',
        items: [
          'Led executive board meetings and strategic planning for 80+ member chapter',
          'Allocated and managed $50,000+ annual operating budget',
          'Directed judiciary processes and standards board for member accountability',
          'Coordinated philanthropic initiatives raising $25,000+ for cancer research',
          'Strengthened chapter culture through intentional member development programs',
          'Managed relationships with university administration and national organization',
        ],
      },
      {
        type: 'metrics',
        metrics: [
          { value: '$50,000', label: 'Annual Budget Managed', suffix: '+' },
          { value: '80', label: 'Members Led', suffix: '+' },
          { value: '$25,000', label: 'Philanthropy Raised', suffix: '+' },
        ],
      },
      {
        type: 'text',
        title: 'Outcomes',
        content:
          'Successfully led the chapter through two years of growth and stability. Financial management was disciplined and transparent, philanthropic efforts exceeded goals, and member accountability systems functioned effectively. The experience taught me how to lead teams, make difficult decisions, manage budgets, and balance strategic vision with day-to-day operations.',
      },
      {
        type: 'text',
        title: "What I'd Improve Next Time",
        content:
          "I'd implement more structured succession planning to ensure institutional knowledge transferred effectively to new leaders. I'd also create clearer metrics for measuring chapter health beyond just financials—tracking member engagement, academic performance, and community reputation. Finally, I'd invest more time in proactive relationship-building with university administrators rather than reactive crisis management.",
      },
    ],
    outcomes: [
      'Managed $50,000+ annual budget with transparency and accountability',
      'Coordinated philanthropic efforts raising $25,000+ for charity',
      'Strengthened chapter culture and member development systems',
      'Led 80+ member organization through strategic planning and operations',
    ],
  },
];

// Helper function to get featured projects
export const getFeaturedProjects = () => projects.filter((p) => p.featured);

// Helper function to get project by slug
export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
