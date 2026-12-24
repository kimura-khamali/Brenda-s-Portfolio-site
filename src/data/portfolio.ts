export type DesignId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type PaletteId =
  | 'lavender'
  | 'classic-blue'
  | 'midnight-teal'
  | 'terracotta-warm'
  | 'indigo-modern'
  | 'forest-cream'
  | 'rose-plum'
  | 'navy-gold'
  | 'mono-lime';

export interface DesignMeta {
  id: DesignId;
  name: string;
  shortLabel: string;
}

export interface Palette {
  id: PaletteId;
  name: string;
  isDark: boolean;
  bg: string;
  surface: string;
  tint: string;
  softHighlight: string;
  ink: string;
  muted: string;
  accent: string;
  accentHover: string;
  accentInk: string;
  accentText: string;
  border: string;
}

export type ProjectGroupKey = 'software' | 'web-design' | 'data-seo';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  group: ProjectGroupKey;
  title: string;
  description: string;
  stack: string[];
  image: string | null;
  imageAlt: string;
  liveUrl?: string;
  codeUrl?: string;
  label?: string;
  domain?: string;
  metrics?: ProjectMetric[];
  todoNote?: string;
}

export interface ProjectGroup {
  key: ProjectGroupKey;
  title: string;
  subtitle: string;
  projects: Project[];
}

export const DESIGNS: DesignMeta[] = [
  { id: 1, name: 'Clean Minimal', shortLabel: 'Minimal' },
  { id: 2, name: 'Dark Developer', shortLabel: 'Developer' },
  { id: 3, name: 'Bento Grid', shortLabel: 'Bento' },
  { id: 4, name: 'Editorial Magazine', shortLabel: 'Editorial' },
  { id: 5, name: 'Case-Study Sidebar', shortLabel: 'Sidebar' },
  { id: 6, name: 'Bold Colour-Block', shortLabel: 'Colour-Block' },
  { id: 7, name: 'Soft Glass', shortLabel: 'Soft Glass' },
  { id: 8, name: 'Neo-Brutalist', shortLabel: 'Brutalist' },
  { id: 9, name: 'Story Timeline', shortLabel: 'Timeline' },
  { id: 10, name: 'Split-Screen Showcase', shortLabel: 'Split-Screen' },
];

export const PALETTES: Palette[] = [
  {
    id: 'lavender',
    name: 'Lavender',
    isDark: false,
    bg: '#FAF8FF',
    surface: '#FFFFFF',
    tint: '#F1ECFB',
    softHighlight: '#EDE7FB',
    ink: '#1F1B2E',
    muted: '#5B5470',
    accent: '#7C3AED',
    accentHover: '#6D28D9',
    accentInk: '#FFFFFF',
    accentText: '#6D28D9',
    border: '#E4DDF5',
  },
  {
    id: 'classic-blue',
    name: 'Classic Blue',
    isDark: false,
    bg: '#FFFFFF',
    surface: '#F4F7FA',
    tint: '#EEF3F8',
    softHighlight: '#E6EFF7',
    ink: '#1A202C',
    muted: '#4A5568',
    accent: '#1772BD',
    accentHover: '#0F5A96',
    accentInk: '#FFFFFF',
    accentText: '#1772BD',
    border: '#D9E2EC',
  },
  {
    id: 'midnight-teal',
    name: 'Midnight Teal',
    isDark: true,
    bg: '#0D1117',
    surface: '#161B22',
    tint: '#1C222B',
    softHighlight: '#1F2933',
    ink: '#E6EDF3',
    muted: '#8B949E',
    accent: '#2DD4BF',
    accentHover: '#14B8A6',
    accentInk: '#0D1117',
    accentText: '#2DD4BF',
    border: '#30363D',
  },
  {
    id: 'terracotta-warm',
    name: 'Terracotta Warm',
    isDark: false,
    bg: '#FFFBF5',
    surface: '#FFFFFF',
    tint: '#FBF2E6',
    softHighlight: '#F7E9D6',
    ink: '#18181B',
    muted: '#57534E',
    accent: '#EA580C',
    accentHover: '#C2410C',
    accentInk: '#FFFFFF',
    accentText: '#C2410C',
    border: '#E7DFD3',
  },
  {
    id: 'indigo-modern',
    name: 'Indigo Modern',
    isDark: false,
    bg: '#F1F5F9',
    surface: '#FFFFFF',
    tint: '#E8EDF5',
    softHighlight: '#E0E7FF',
    ink: '#0F172A',
    muted: '#64748B',
    accent: '#4F46E5',
    accentHover: '#4338CA',
    accentInk: '#FFFFFF',
    accentText: '#4338CA',
    border: '#E2E8F0',
  },
  {
    id: 'forest-cream',
    name: 'Forest & Cream',
    isDark: false,
    bg: '#F7F4EC',
    surface: '#FFFFFF',
    tint: '#EFEBE0',
    softHighlight: '#E6EFE7',
    ink: '#1C1917',
    muted: '#57534E',
    accent: '#166534',
    accentHover: '#14532D',
    accentInk: '#FFFFFF',
    accentText: '#166534',
    border: '#DDD6C3',
  },
  {
    id: 'rose-plum',
    name: 'Rose & Plum',
    isDark: false,
    bg: '#FFF7F9',
    surface: '#FFFFFF',
    tint: '#FBEBF0',
    softHighlight: '#F8DFE8',
    ink: '#1F1720',
    muted: '#6B5B66',
    accent: '#BE185D',
    accentHover: '#9D174D',
    accentInk: '#FFFFFF',
    accentText: '#9D174D',
    border: '#F1D5E0',
  },
  {
    id: 'navy-gold',
    name: 'Navy & Gold',
    isDark: true,
    bg: '#16233F',
    surface: '#1E2F52',
    tint: '#24375F',
    softHighlight: '#2A3F6A',
    ink: '#F1F5F9',
    muted: '#A9B4C8',
    accent: '#F5B301',
    accentHover: '#D99E00',
    accentInk: '#111827',
    accentText: '#F5B301',
    border: '#33466E',
  },
  {
    id: 'mono-lime',
    name: 'Mono & Lime',
    isDark: false,
    bg: '#FAFAFA',
    surface: '#FFFFFF',
    tint: '#F2F2F2',
    softHighlight: '#ECF5DC',
    ink: '#111111',
    muted: '#555555',
    accent: '#65A30D',
    accentHover: '#4D7C0F',
    accentInk: '#111111',
    accentText: '#4D7C0F',
    border: '#DDDDDD',
  },
];

export const PROFILE = {
  fullName: 'Brenda Khamali Kimura',
  shortName: 'Brenda Khamali',
  role: 'Fullstack Developer · Web Design · SEO & Data',
  location: 'Kenya',
  photo: '/profile.png',
  photoAlt: 'Portrait photograph of Brenda Khamali Kimura',
  introVideo: '/intro-video.mp4',
  introVideoLabel: 'Introduction video of Brenda Khamali Kimura',
  intro:
    "I'm a fullstack developer in Kenya who builds websites and web apps, designs them to look good, and uses SEO and data to show they work. I work with React, Next.js, Python and Squarespace, and I bring monitoring and evaluation (MEL) experience from nonprofit work. I help schools, nonprofits and small businesses get online and see their results. I'm always growing, I keep shipping, and I'm open to roles where I can keep growing.",
  cvUrl: '/Brenda-Khamali-CV.pdf',
  cvFileName: 'Brenda-Khamali-CV.pdf',
  githubUrl: 'https://github.com/kimura-khamali',
  linkedinUrl: 'https://www.linkedin.com/in/brenda-khamali-61ba312b2/',
  email: 'kimurakhamali@gmail.com',
  emailHref: 'mailto:kimurakhamali@gmail.com',
  contactNote:
    'Open to junior fullstack developer roles and freelance web projects. Reach me directly by email or connect on GitHub and LinkedIn.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECT_GROUPS: ProjectGroup[] = [
  {
    key: 'software',
    title: 'Software Development',
    subtitle: 'Fullstack and frontend web applications built with modern frameworks and APIs.',
    projects: [
      {
        id: 'shawazi',
        group: 'software',
        title: 'Shawazi',
        description:
          'Built with Next.js and Python to support transparent land buying for buyers, sellers, and lawyers.',
        stack: ['Next.js', 'Python', 'REST APIs'],
        image: null,
        imageAlt: 'Shawazi project placeholder',
        liveUrl: 'https://shawazi-magezi.vercel.app/',
        codeUrl: 'https://github.com/kimura-khamali/Shawazi',
      },
      {
        id: 'suubi',
        group: 'software',
        title: 'Suubi',
        description:
          'Built with React, Python, and Kotlin to improve transparency between farmers and SACCOs.',
        stack: ['React', 'Python', 'Kotlin'],
        image: null,
        imageAlt: 'Suubi project placeholder',
        liveUrl: 'https://my-suubi-webpage.vercel.app/',
        codeUrl: 'https://github.com/kimura-khamali/Suubi-Frontend',
      },
      {
        id: 'akili-quiz',
        group: 'software',
        title: 'Quiz App Game (Akili)',
        description:
          'An interactive quiz game built with HTML, CSS, and JavaScript where players track scores and compete.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        image: null,
        imageAlt: 'Quiz App Game (Akili) project placeholder',
        liveUrl: 'https://akili-quiz.vercel.app/',
        codeUrl: 'https://github.com/kimura-khamali/AkiliQuiz',
      },
      {
        id: 'cbc-lesson-planner',
        group: 'software',
        title: 'CBC Lesson Planner',
        description:
          'Web app for CBC lesson planning. [TODO: Confirm description and tech stack.]',
        stack: [],
        image: null,
        imageAlt: 'CBC Lesson Planner project placeholder',
        liveUrl: 'https://cbc-lesson-planner.ai.studio',
      },
      {
        id: 'tech-lead',
        group: 'software',
        title: 'Tech Lead',
        description: 'Next.js technology company landing page.',
        stack: ['Next.js'],
        image: null,
        imageAlt: 'Tech Lead project placeholder',
        liveUrl: 'https://tech-lead-lr7t.vercel.app',
        codeUrl: 'https://github.com/kimura-khamali/Tech-lead',
      },
    ],
  },
  {
    key: 'web-design',
    title: 'Web Design (Squarespace)',
    subtitle: 'Client websites and portfolios on Squarespace.',
    projects: [
      {
        id: 'a-fresh-solution',
        group: 'web-design',
        title: 'A Fresh Solution',
        description: 'Capacity building for nonprofits and NGOs — a site I built.',
        stack: ['Squarespace'],
        domain: 'afreshsolution.com',
        image: '/project-afreshsolution.png',
        imageAlt: 'Homepage preview of A Fresh Solution Squarespace website',
        liveUrl: 'https://www.afreshsolution.com/',
      },
      {
        id: 'california-international-school',
        group: 'web-design',
        title: 'California International School',
        description:
          'School site I redesigned, plus SEO, Analytics and Search Console work.',
        stack: ['Squarespace'],
        domain: 'cainternationalschool.com',
        image: null,
        imageAlt: 'California International School website placeholder',
        liveUrl: 'https://www.cainternationalschool.com/',
      },
      {
        id: 'ballonstudio',
        group: 'web-design',
        title: 'ballonSTUDIO',
        description:
          'Architecture studio site with a video hero — Squarespace site I worked on.',
        stack: ['Squarespace'],
        domain: 'ballonstudio.com',
        image: '/project-ballonstudio.png',
        imageAlt: 'Homepage preview of ballonSTUDIO Squarespace website',
        liveUrl: 'https://www.ballonstudio.com/',
      },
      {
        id: 'history-insite',
        group: 'web-design',
        title: 'History InSite',
        description:
          'Heritage and storytelling site with online scheduling — Squarespace site I worked on.',
        stack: ['Squarespace'],
        domain: 'historyinsite.com',
        image: '/project-historyinsite.png',
        imageAlt: 'Homepage preview of History InSite Squarespace website',
        liveUrl: 'https://www.historyinsite.com/',
      },
      {
        id: 'larson-shores',
        group: 'web-design',
        title: 'Larson Shores Architects',
        description:
          'Architecture portfolio site with online scheduling — Squarespace site I worked on.',
        stack: ['Squarespace'],
        domain: 'larsonshores.com',
        image: '/project-larsonshores.png',
        imageAlt: 'Homepage preview of Larson Shores Architects Squarespace website',
        liveUrl: 'https://www.larsonshores.com/',
      },
      {
        id: 'bread-of-life',
        group: 'web-design',
        title: 'Bread of Life',
        description:
          'Spiritual community and nonprofit site — Squarespace site I worked on.',
        stack: ['Squarespace'],
        domain: 'breadoflife.org',
        image: '/project-breadoflife.png',
        imageAlt: 'Homepage preview of Bread of Life Squarespace website',
        liveUrl: 'https://www.breadoflife.org/',
      },
      {
        id: 'whitney-nye',
        group: 'web-design',
        title: 'Whitney Nye',
        description: 'Artist portfolio site — Squarespace site I worked on.',
        stack: ['Squarespace'],
        domain: 'whitneynye.com',
        image: null,
        imageAlt: 'Whitney Nye website placeholder',
        liveUrl: 'https://www.whitneynye.com/',
      },
    ],
  },
  {
    key: 'data-seo',
    title: 'Data, SEO & MEL',
    subtitle:
      'Search visibility, analytics, structured tracking, MEL support, and coordination systems.',
    projects: [
      {
        id: 'glad-ai-literacy',
        group: 'data-seo',
        title: 'Glad Technology AI literacy training tracking',
        description:
          'I co-led AI literacy training for 30 participants, collected 155 feedback responses, and tracked an average comprehension score of 7.85/10.',
        stack: ['Tracking', 'Feedback Analysis', 'Excel'],
        label: 'Case study',
        image: null,
        imageAlt: 'Glad Technology AI literacy training tracking case study placeholder',
        metrics: [
          { value: '30', label: 'Participants' },
          { value: '155', label: 'Feedback responses' },
          { value: '7.85/10', label: 'Avg. comprehension' },
        ],
      },
      {
        id: 'girls-on-fire',
        group: 'data-seo',
        title: 'Girls on Fire mentorship coordination system',
        description:
          'A tracking and check-in system I created to coordinate 8 mentors and 20 mentees.',
        stack: ['Coordination System', 'Check-in Tracking', 'Excel'],
        label: 'Case study',
        image: null,
        imageAlt: 'Girls on Fire mentorship coordination system case study placeholder',
        metrics: [
          { value: '8', label: 'Mentors' },
          { value: '20', label: 'Mentees' },
        ],
      },
      {
        id: 'shofco-mel',
        group: 'data-seo',
        title: 'Strategy and MEL Support, SHOFCO',
        description:
          'Tracked youth enrolment data against an annual target, followed participants through employability courses and SACCO loans, joined MEL team sessions, supported platform adoption, customer data management, reporting and feedback analysis.',
        stack: [],
        label: 'Case study',
        image: null,
        imageAlt: 'Strategy and MEL Support, SHOFCO case study placeholder',
      },
    ],
  },
];

export const SEO_OVERVIEW = {
  heading: 'SEO & Search Visibility',
  summary:
    'SEO helps people find your website on Google instead of leaving it buried online. I pair clean technical setup with Google Analytics and Search Console so search engines understand your site and updates are guided by real search data.',
  pillars: [
    {
      title: 'Technical SEO & Structure',
      description:
        'Clean page titles, meta descriptions, keyword research, and schema markup (JSON-LD) so search engines can index and understand your pages.',
    },
    {
      title: 'Google Search Console',
      description:
        'Monitors indexing, search queries, and site errors so you can see how visitors discover your pages in Google search.',
    },
    {
      title: 'Google Analytics',
      description:
        'Tracks traffic and how visitors move through your site so decisions are backed by real usage data instead of guesswork.',
    },
  ],
  project: {
    title: 'California International School',
    domain: 'cainternationalschool.com',
    url: 'https://www.cainternationalschool.com/',
    description:
      'I built the Squarespace website redesign and handle ongoing SEO, Google Analytics, and Google Search Console work for the school.',
    tools: ['SEO', 'Google Analytics', 'Search Console', 'Squarespace'],
  },
};

export const ALL_PROJECTS: Project[] = PROJECT_GROUPS.flatMap((g) => g.projects);

export const SKILLS: string[] = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Python',
  'REST APIs',
  'SQL',
  'Git',
  'Squarespace',
  'SEO',
  'Google Analytics',
  'Search Console',
  'n8n',
  'Excel',
];
