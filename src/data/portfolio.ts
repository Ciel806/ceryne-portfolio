export type SectionKey = 'projects' | 'experience' | 'skills' | 'awards' | 'contact';

export interface SkillGroupItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ContactItem {
  id: string;
  index: string;
  label: string;
  value: string;
  href: string;
  action: 'copy' | 'github' | 'external';
  summary: string;
}

export interface Profile {
  name: string;
  roles: string[];
  summary: string;
  location: string;
  email: string;
  phone: string;
  university: string;
  degree: string;
  period: string;
  gpa: string;
  links: {
    github: string;
    githubUsername: string;
    linkedin: string;
    canvaPortfolio: string;
    oldSite: string;
  };
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  stack: string[];
  summary: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  metricBadge: string;
  previewType: 'radioactive' | 'portfolio' | 'nyx' | 'gamesvault' | 'kostelle' | 'debtstranding';
}

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  type: 'Leadership' | 'Development' | 'Organization' | 'Education';
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools';
}

export interface CompetitionItem {
  id: string;
  index: string;
  name: string;
  role: string;
  year: string;
  category: 'Hackathon' | 'Cybersecurity CTF';
  organizer: string;
  description: string;
  focus: string[];
}

export interface GithubProfileData {
  login: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url?: string;
}

export interface GithubRepoData {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  homepage?: string | null;
}

export interface DotGridConfig {
  gap: number;
  baseRadius: number;
  maxRadius: number;
  lensRadius: number;
  pushStrength: number;
  ripplesEnabled: boolean;
}

export const DEFAULT_DOT_CONFIG: DotGridConfig = {
  gap: 28,
  baseRadius: 1.25,
  maxRadius: 4.3,
  lensRadius: 175,
  pushStrength: 18,
  ripplesEnabled: true,
};

export const PROFILE: Profile = {
  name: 'CERYNE',
  roles: [
    'Web Developer',
    'Frontend Developer',
    'Informatics Student',
    'CTF Participant',
  ],
  summary:
    'Third-year Informatics student at Universitas Multimedia Nusantara focusing on web development with React, JavaScript, Node.js, and Tailwind CSS. Currently looking for a web development internship.',
  location: 'Tangerang, Indonesia',
  email: 'ceryne.lim@gmail.com',
  phone: '+62 822-1086-8880',
  university: 'Universitas Multimedia Nusantara',
  degree: 'Bachelor of Informatics',
  period: 'August 2024 – August 2028',
  gpa: '3.75 / 4.00',
  links: {
    github: 'https://github.com/Ciel806',
    githubUsername: 'Ciel806',
    linkedin: 'https://www.linkedin.com/in/ceryne-ceryne-570b602b5/',
    canvaPortfolio: 'https://canva.link/yhydm9tzkrk17zd',
    oldSite: 'https://ceryne.netlify.app',
  },
};

export const HERO_METRICS = [
  { value: 3.75, decimals: 2, suffix: '', label: 'GPA / 4.00' },
  { value: 100, decimals: 0, suffix: '', label: 'Best Practices' },
  { value: 90, decimals: 0, suffix: '+', label: 'Avg Lighthouse' },
  { value: 4, decimals: 0, suffix: '', label: 'CTFs & Hackathons' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'radioactive26',
    index: '01',
    title: 'Radioactive26',
    subtitle: 'Event Website',
    year: '2026',
    category: 'Web Platform',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'Node.js'],
    summary:
      'Event website for Radioactive 2026 with schedules, guest lineups, and ticketing info.',
    highlights: [
      'Translated Figma wireframes into responsive UI components using Tailwind CSS.',
      'Integrated REST APIs to display dynamic event schedules, guest lineups, and ticketing details.',
    ],
    liveUrl: 'https://radioactive26.com/',
    metricBadge: 'Live',
    previewType: 'radioactive',
  },
  {
    id: 'portfolio',
    index: '02',
    title: 'Website Portfolio',
    subtitle: 'Previous Personal Site',
    year: '2025',
    category: 'Personal Site',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Personal portfolio built with React, TypeScript, and Tailwind CSS.',
    highlights: [
      'Designed and built a responsive developer portfolio using TypeScript and Tailwind CSS with automated deployment.',
      'Optimized web vitals to achieve a 100 Best Practices and 90+ average Google Lighthouse score across SEO and Accessibility.',
    ],
    liveUrl: 'https://ceryne.netlify.app',
    metricBadge: 'Lighthouse 90+',
    previewType: 'portfolio',
  },
  {
    id: 'nyx-hotel',
    index: '03',
    title: 'Nyx Hotel Platform',
    subtitle: 'Hotel Reservation System',
    year: '2025',
    category: 'Full-Stack Web',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL'],
    summary:
      'Hotel booking site with a landing page, room filtering catalog, and admin portal.',
    highlights: [
      'Designed the base UI and built key pages, including the public landing page, room filtering catalog, and admin portal.',
      'Implemented React state management for room availability, filtering, and reservation flows.',
    ],
    repoUrl: 'https://github.com/Willyapee/hotel_reservation_system',
    metricBadge: 'Full-Stack',
    previewType: 'nyx',
  },
  {
    id: 'gamesvault',
    index: '04',
    title: 'GamesVault',
    subtitle: 'Product Showcase Catalog',
    year: '2025',
    category: 'E-Commerce UI',
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    summary:
      'Product showcase catalog with stock indicators and links to Shopee and Tokopedia.',
    highlights: [
      'Built a responsive product showcase catalog with stock indicators to display item availability.',
      'Implemented dynamic external linking to route buyers to authorized marketplace listings (Shopee and Tokopedia).',
    ],
    liveUrl: 'https://gamesvault.vercel.app',
    metricBadge: 'Live',
    previewType: 'gamesvault',
  },
  {
    id: 'kostelle',
    index: '05',
    title: 'Kostelle',
    subtitle: 'Android App',
    year: '2025',
    category: 'Mobile App',
    stack: ['Android Studio', 'Kotlin'],
    summary:
      'Android application built with Kotlin in Android Studio.',
    highlights: [
      'Built native Android screens and user flows using Kotlin in Android Studio.',
    ],
    repoUrl: 'https://github.com/Lnyx90/Kostelle',
    metricBadge: 'Android',
    previewType: 'kostelle',
  },
  {
    id: 'debt-stranding',
    index: '06',
    title: 'Debt Stranding',
    subtitle: '3D Game Project',
    year: '2025',
    category: 'Game Dev',
    stack: ['Unity', 'C#'],
    summary:
      '3D game project built with Unity and C#.',
    highlights: [
      'Developed gameplay mechanics and scripts using Unity and C#.',
    ],
    repoUrl: 'https://github.com/cindykhoe06/DebtStranding',
    metricBadge: 'Unity',
    previewType: 'debtstranding',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cybersec-vp',
    index: '01',
    organization: 'Cybersecurity Community',
    role: 'Vice President',
    period: '2025 – 2026',
    location: 'UMN, Tangerang',
    type: 'Leadership',
    summary:
      'Vice President of the campus cybersecurity community at UMN.',
    highlights: [
      'Coordinated community operations, technical workshops, and internal cybersecurity competitions.',
      'Presented and demonstrated the Cybersecurity Lab to external guests and prospective students.',
    ],
    tags: ['Leadership', 'Events', 'Cybersecurity'],
  },
  {
    id: 'umn-radio',
    index: '02',
    organization: 'UMN Radio',
    role: 'Website Developer',
    period: '2025 – Present',
    location: 'UMN, Tangerang',
    type: 'Development',
    summary:
      'Website developer maintaining and rebuilding the UMN Radio website.',
    highlights: [
      'Collaborated with other members to update and maintain the existing website according to the Radio team.',
      'Developing the new UMN Radio website with division members using React, JavaScript, Node.js, and Tailwind CSS.',
    ],
    tags: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 'radioactive-2026',
    index: '03',
    organization: 'Radioactive 2026',
    role: 'Website Division Member',
    period: '2026 – Present',
    location: 'UMN, Tangerang',
    type: 'Organization',
    summary:
      'Website division member working on the Radioactive 2026 event site.',
    highlights: [
      'Converted Figma designs into responsive Tailwind CSS components.',
      'Integrated REST APIs for schedules, guest lineups, and ticketing details.',
    ],
    tags: ['React', 'Tailwind CSS', 'REST APIs', 'Figma'],
  },
  {
    id: 'umn-edu',
    index: '04',
    organization: 'Universitas Multimedia Nusantara',
    role: 'Bachelor of Informatics',
    period: 'Aug 2024 – Aug 2028',
    location: 'Tangerang, Indonesia',
    type: 'Education',
    summary:
      'Third-year Informatics student in Tangerang, Indonesia.',
    highlights: [
      'GPA: 3.75 / 4.00.',
      'Coursework and team projects across web development, databases, mobile apps, and security.',
    ],
    tags: ['GPA 3.75', 'Informatics', 'UMN'],
  },
];

export const SKILLS: SkillItem[] = [
  // Frontend
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },
  { name: 'Vue.js', category: 'Frontend' },
  { name: 'Angular', category: 'Frontend' },
  { name: 'Kotlin', category: 'Frontend' },

  // Backend
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'MySQL', category: 'Backend' },
  { name: 'SQL', category: 'Backend' },
  { name: 'Python', category: 'Backend' },

  // Tools
  { name: 'Git', category: 'Tools' },
  { name: 'GitHub', category: 'Tools' },
  { name: 'Figma', category: 'Tools' },
  { name: 'VS Code', category: 'Tools' },
  { name: 'Android Studio', category: 'Tools' },
];

export const SKILL_GROUPS: SkillGroupItem[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    subtitle: 'Web & mobile interfaces',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Vue.js', 'Angular', 'Kotlin'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend',
    subtitle: 'Servers, APIs & databases',
    items: ['Node.js', 'Express.js', 'REST APIs', 'MySQL', 'SQL', 'Python'],
  },
  {
    id: 'languages',
    index: '03',
    title: 'Languages',
    subtitle: 'Coursework & projects',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Kotlin', 'C#', 'C'],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools',
    subtitle: 'Design & development',
    items: ['Git', 'GitHub', 'Figma', 'VS Code', 'Android Studio'],
  },
];

export const CONTACT_ITEMS: ContactItem[] = [
  {
    id: 'email',
    index: '01',
    label: 'Email',
    value: 'ceryne.lim@gmail.com',
    href: 'mailto:ceryne.lim@gmail.com',
    action: 'copy',
    summary: 'Best way to reach me about web development internships or projects.',
  },
  {
    id: 'github',
    index: '02',
    label: 'GitHub',
    value: 'github.com/Ciel806',
    href: 'https://github.com/Ciel806',
    action: 'github',
    summary: 'Repositories, recent code, and project links.',
  },
  {
    id: 'linkedin',
    index: '03',
    label: 'LinkedIn',
    value: 'in/ceryne-ceryne-570b602b5',
    href: 'https://www.linkedin.com/in/ceryne-ceryne-570b602b5/',
    action: 'external',
    summary: 'Education, organization roles, and competition history.',
  },
  {
    id: 'canva',
    index: '04',
    label: 'Portfolio',
    value: 'canva.link/yhydm9tzkrk17zd',
    href: 'https://canva.link/yhydm9tzkrk17zd',
    action: 'external',
    summary: 'Visual slide portfolio on Canva.',
  },
];

export const MARQUEE_ROW_ONE = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Vue.js',
  'Angular',
  'Kotlin',
];

export const MARQUEE_ROW_TWO = [
  'Node.js',
  'Express.js',
  'REST APIs',
  'MySQL',
  'SQL',
  'Python',
  'Git',
  'GitHub',
  'Figma',
  'Android Studio',
];

export const COMPETITIONS: CompetitionItem[] = [
  {
    id: 'garuda-hacks',
    index: '01',
    name: 'Garuda Hacks 2026',
    role: 'Participant',
    year: '2026',
    category: 'Hackathon',
    organizer: 'Garuda Hacks',
    description:
      'Team hackathon project built over the weekend.',
    focus: ['Hackathon', 'Team'],
  },
  {
    id: 'itechno-cup',
    index: '02',
    name: 'ITechno Cup 2026',
    role: 'Participant',
    year: '2026',
    category: 'Cybersecurity CTF',
    organizer: 'ITechno Cup',
    description:
      'Participated in the national CTF competition.',
    focus: ['CTF', 'Security'],
  },
  {
    id: 'google-ctf',
    index: '03',
    name: 'Google CTF',
    role: 'Participant',
    year: '2025',
    category: 'Cybersecurity CTF',
    organizer: 'Google',
    description:
      'Participated in Google CTF and tried entry-level challenges.',
    focus: ['CTF', 'Web', 'Crypto'],
  },
  {
    id: 'arkavidia-9',
    index: '04',
    name: 'Arkavidia 9.0 CTF',
    role: 'Participant',
    year: '2025',
    category: 'Cybersecurity CTF',
    organizer: 'ITB (Arkavidia)',
    description:
      'Team-based CTF competition hosted by ITB.',
    focus: ['CTF', 'Team'],
  },
];

export const FALLBACK_GITHUB_PROFILE: GithubProfileData = {
  login: 'Ciel806',
  name: 'Ceryne',
  bio: 'Informatics student at Universitas Multimedia Nusantara.',
  public_repos: 12,
  followers: 18,
  following: 22,
  html_url: 'https://github.com/Ciel806',
};

export const FALLBACK_GITHUB_REPOS: GithubRepoData[] = [
  {
    id: 1,
    name: 'hotel_reservation_system',
    description: 'Hotel reservation system built with React, Tailwind CSS, Express.js, and MySQL.',
    language: 'JavaScript',
    stargazers_count: 3,
    forks_count: 1,
    html_url: 'https://github.com/Willyapee/hotel_reservation_system',
    updated_at: '2026-08-18T10:00:00Z',
  },
  {
    id: 2,
    name: 'Kostelle',
    description: 'Android app built with Kotlin in Android Studio.',
    language: 'Kotlin',
    stargazers_count: 2,
    forks_count: 0,
    html_url: 'https://github.com/Lnyx90/Kostelle',
    updated_at: '2026-07-12T10:00:00Z',
  },
  {
    id: 3,
    name: 'DebtStranding',
    description: '3D game project built with Unity and C#.',
    language: 'C#',
    stargazers_count: 2,
    forks_count: 0,
    html_url: 'https://github.com/cindykhoe06/DebtStranding',
    updated_at: '2026-06-05T10:00:00Z',
  },
  {
    id: 4,
    name: 'radioactive26-web',
    description: 'Event website for Radioactive 2026.',
    language: 'JavaScript',
    stargazers_count: 4,
    forks_count: 1,
    html_url: 'https://radioactive26.com/',
    updated_at: '2026-05-20T10:00:00Z',
    homepage: 'https://radioactive26.com/',
  },
  {
    id: 5,
    name: 'gamesvault',
    description: 'Product catalog with stock indicators and marketplace links.',
    language: 'JavaScript',
    stargazers_count: 2,
    forks_count: 0,
    html_url: 'https://gamesvault.vercel.app',
    updated_at: '2026-04-11T10:00:00Z',
    homepage: 'https://gamesvault.vercel.app',
  },
  {
    id: 6,
    name: 'ceryne-portfolio',
    description: 'Personal website built with React, TypeScript, and Tailwind CSS.',
    language: 'TypeScript',
    stargazers_count: 1,
    forks_count: 0,
    html_url: 'https://github.com/Ciel806',
    updated_at: '2026-12-22T07:30:00Z',
    homepage: 'https://ceryne.netlify.app',
  },
];
