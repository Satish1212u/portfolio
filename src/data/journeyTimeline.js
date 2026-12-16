import { experiences } from './experiences';
import {
  LuGraduationCap,
  LuBriefcase,
  LuShieldCheck,
  LuPenTool,
  LuAward,
  LuLayers,
} from 'react-icons/lu';

export const TIMELINE_FILTERS = [
  { id: 'All', label: 'All' },
  { id: 'Education', label: 'Education' },
  { id: 'Experience', label: 'Experience' },
  { id: 'Projects', label: 'Projects' },
  { id: 'Certifications', label: 'Certifications' },
];

export const KIND_STYLES = {
  education: {
    label: 'Education',
    badgeClass: 'bg-[#2DD881]/15 text-[#BDF9D8] border-[#2DD881]/30',
    iconBgClass: 'bg-[#2DD881]/15 text-[#2DD881] border-[#2DD881]/35',
    accentLineClass: 'from-[#2DD881] to-[#10B981]',
    nodeRingClass: 'border-[#2DD881]',
  },
  experience: {
    label: 'Experience',
    badgeClass: 'bg-[#10B981]/15 text-[#2DD881] border-[#10B981]/35',
    iconBgClass: 'bg-[#10B981]/15 text-[#2DD881] border-[#10B981]/35',
    accentLineClass: 'from-[#10B981] to-[#2DD881]',
    nodeRingClass: 'border-[#10B981]',
  },
  project: {
    label: 'Project',
    badgeClass: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
    iconBgClass: 'bg-teal-500/15 text-teal-300 border-teal-400/35',
    accentLineClass: 'from-teal-400 to-[#2DD881]',
    nodeRingClass: 'border-teal-400',
  },
  certification: {
    label: 'Certification',
    badgeClass: 'bg-emerald-400/15 text-[#BDF9D8] border-emerald-300/35',
    iconBgClass: 'bg-emerald-400/15 text-[#BDF9D8] border-emerald-300/35',
    accentLineClass: 'from-[#BDF9D8] to-[#2DD881]',
    nodeRingClass: 'border-[#BDF9D8]',
  },
  learning: {
    label: 'Learning',
    badgeClass: 'bg-[#2DD881]/10 text-[#BFC7C5] border-[#2DD881]/25',
    iconBgClass: 'bg-[#2DD881]/10 text-[#BDF9D8] border-[#2DD881]/25',
    accentLineClass: 'from-[#2DD881]/80 to-[#10B981]/80',
    nodeRingClass: 'border-[#2DD881]/80',
  },
};

export const JOURNEY_MILESTONES = [
  ...experiences.map(item => ({
    id: item.id,
    kind: 'experience',
    categories: ['All', 'Experience'],
    year: item.period,
    title: item.title,
    subtitle: `${item.organization} · ${item.location}`,
    description: item.description,
    status: item.current ? 'Active Role' : 'Completed',
    isCurrent: Boolean(item.current),
    icon: LuBriefcase,
  })),
  {
    id: 'raksha-ai-hackathon',
    kind: 'project',
    categories: ['All', 'Projects', 'Certifications'],
    year: '2025',
    title: 'Raksha AI Hackathon Project',
    subtitle: 'AI & Cyber Safety Platform',
    description:
      'Developed an AI-powered platform to help users identify scams, understand cyber threats, and get safety guidance in simple language.',
    status: '3rd Place · HackForge 2K25',
    isCurrent: false,
    icon: LuShieldCheck,
    skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'API Integration'],
    details: {
      summary:
        'Awarded 3rd Place at HackForge 2K25 (Feb 2025) for building an accessible cybersecurity assistant focused on scam detection and digital safety awareness.',
      highlights: [
        'AI-driven scam analysis and threat breakdown',
        'Step-by-step safety guidance in plain language',
      ],
      links: {
        liveUrl: 'https://raksha-ai-hazel.vercel.app/',
        githubUrl: 'https://github.com/Satish1212u/rakshaai-frontend',
      },
      certificate: {
        title: '3rd Place — HackForge 2K25',
        category: 'Hackathon Winner',
        date: 'Feb 2025',
        image: '/Certificate 1.png',
      },
    },
  },
  {
    id: 'bca-mdu',
    kind: 'education',
    categories: ['All', 'Education'],
    year: '2024 - Present',
    title: 'Bachelor of Computer Applications (BCA)',
    subtitle: 'Maharishi Dayanand University',
    description:
      'Pursuing degree with focus on software engineering, web technologies, and database management.',
    status: 'Pursuing',
    isCurrent: true,
    icon: LuGraduationCap,
    skills: ['Software Engineering', 'Web Technologies', 'Database Management'],
    details: {
      summary:
        'Building strong computer science fundamentals alongside practical full-stack and frontend development.',
      highlights: [
        'Core coursework in software engineering & DBMS',
        'Applied web technology projects and hackathons',
      ],
    },
  },
  {
    id: 'react-modern-ui',
    kind: 'project',
    categories: ['All', 'Projects'],
    year: '2024',
    title: 'React & Modern UI Development',
    subtitle: 'Personal Projects',
    description:
      'Built modern responsive web applications using React.js, Tailwind CSS, animations, and component-based architecture.',
    status: 'Milestone',
    isCurrent: false,
    icon: LuLayers,
    skills: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Component Architecture'],
    details: {
      summary:
        'Transitioned into component-driven frontend engineering with interactive motion and clean layout systems.',
      highlights: [
        'Reusable UI components and responsive grids',
        'Interactive state and animation workflows',
      ],
    },
  },
  {
    id: 'ui-ux-learning',
    kind: 'learning',
    categories: ['All', 'Education'],
    year: '2022',
    title: 'UI/UX Design Learning',
    subtitle: 'Creative Design Journey',
    description:
      'Learned modern UI/UX principles, responsive layouts, color systems, and user-centered design practices.',
    status: 'Learning Milestone',
    isCurrent: false,
    icon: LuPenTool,
    skills: ['UI/UX Principles', 'Responsive Layouts', 'Color Systems', 'User-Centered Design'],
    details: {
      summary:
        'Developed a design-first mindset to pair clean visual hierarchy with accessible frontend code.',
      highlights: [
        'Typography, spacing, and color system foundations',
        'Responsive grid and user-centered layout design',
      ],
    },
  },
  {
    id: 'frontend-certification',
    kind: 'certification',
    categories: ['All', 'Certifications'],
    year: '2021',
    title: 'Frontend Development Certification',
    subtitle: 'Professional Online Program',
    description:
      'Successfully completed an intensive web development program focused on modern frontend technologies including HTML, CSS, JavaScript, React.js, and responsive UI design.',
    status: 'Certified',
    isCurrent: false,
    icon: LuAward,
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Responsive UI'],
    details: {
      summary:
        'Completed structured hands-on training covering core web standards and modern React application development.',
      highlights: [
        'Semantic HTML5, CSS3, and modern JavaScript',
        'React.js fundamentals and responsive UI workflows',
      ],
    },
  },
];
