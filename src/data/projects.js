const ai = 'AI & Machine Learning';
const automation = 'Automation Engineering';
const cloud = 'Cloud & DevOps';
const fullStack = 'Full Stack Development';
const backend = 'Backend Development';
const frontend = 'Frontend Development';
const extensions = 'Browser Extensions';
const commerce = 'E-commerce';

export const categories = [
  'All Projects', 'Featured', ai, automation, cloud, fullStack, backend, frontend, extensions, commerce,
];

const github = repo => `https://github.com/Satish1212u/${repo}`;

// The display order also determines the homepage selection.
export const projects = [
  {
    title: 'EdgeCDN Control Plane',
    categories: [cloud, fullStack, backend],
    description: 'A CDN control plane for managing domains, edge nodes, cache invalidation and security policies.',
    details: 'FastAPI exposes zone, analytics and administration endpoints. The cache service publishes purge requests through Redis, and a Go Fiber service exposes edge health checks.',
    tags: ['FastAPI', 'React', 'Go Fiber', 'PostgreSQL', 'Redis', 'Docker', 'Tailwind CSS', 'Vite'],
    image: '/projects/edge.jpg',
    githubUrl: github('cloud-cdn'),
  },
  {
    title: 'SkillSetu',
    categories: [fullStack, ai],
    description: 'A skills dashboard that compares student profiles with job requirements and highlights gaps to address.',
    details: 'Express routes calculate job matches and learning roadmaps from skill requirements. The chat service adds role-specific context for students, institutes and employers.',
    tags: ['React', 'TypeScript', 'Express', 'Recharts', 'Gemini'],
    image: '/projects/skill.jpg',
    githubUrl: github('SkillSetu'),
    liveUrl: 'https://skillsetuai.vercel.app/',
  },
  {
    title: 'Advanced AdBlocker & Privacy Shield',
    categories: [extensions],
    description: 'A Chromium extension with separate controls for ads, trackers and cosmetic filters.',
    details: 'The extension manages Manifest V3 request rules in a service worker. Users can enable filter categories, add custom rules and make exceptions for individual sites.',
    tags: ['TypeScript', 'React', 'Manifest V3', 'Vite'],
    image: '/projects/ad.jpg',
    githubUrl: github('advanced-shileld'),
  },
  {
    title: 'RailTrack India',
    categories: [fullStack],
    description: 'A railway search app for checking train status, browsing station boards and finding trains between stations.',
    details: 'A conversational assistant identifies train numbers and follow-up questions. A shared provider interface supports RailEngine lookups and local test data.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zod'],
    image: '/projects/rail.jpg',
  },
  {
    title: 'AI Email Assistant',
    categories: [automation, ai],
    description: 'An n8n workflow that classifies Gmail messages with Gemini and routes draft replies to Telegram for approval.',
    details: 'The first workflow archives selected messages or creates drafts and logs their status in Google Sheets. A second workflow matches Telegram decisions to draft IDs and sends approved replies through Gmail.',
    tags: ['n8n', 'Gemini', 'Gmail', 'Google Sheets', 'Telegram'],
    steps: ['Gmail', 'Gemini', 'Approval'],
  },
  {
    title: 'VaultMail',
    categories: [backend, fullStack],
    description: 'A temporary email service with ten-minute inboxes, an option to extend them and automatic inbox refreshes.',
    details: 'An inbound endpoint checks mailbox expiry and filters duplicate message IDs. Supabase stores mailboxes, messages and attachment metadata in separate PostgreSQL tables. The browser checks for new mail every five seconds.',
    tags: ['React', 'TypeScript', 'TanStack Start', 'Supabase', 'PostgreSQL'],
    image: '/projects/vault.jpg',
  },
  {
    title: 'AtmosIQ',
    categories: [fullStack, ai],
    description: 'A weather dashboard that combines city forecasts, air quality readings and AI-generated local weather insights.',
    details: 'The React interface presents current conditions and forecast data. An Express API handles weather queries and provides separate routes for travel and AI insights.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Vite'],
    image: '/Atmos.png',
    imageFit: 'contain',
    githubUrl: github('AtmosIQ'),
    liveUrl: 'https://atmosiqai.vercel.app/',
  },
  {
    title: 'Jeeva AI',
    categories: [ai, backend],
    description: 'A multilingual Telegram assistant that helps users interpret medical reports and prescriptions.',
    details: 'Document handlers route uploads to separate report and prescription parsers. The comparison service identifies changes between reports.',
    tags: ['TypeScript', 'Telegram', 'Gemini', 'Prisma', 'PostgreSQL'],
    image: '/jeeva.png',
    githubUrl: github('Jeeva-AI'),
    liveUrl: 'https://t.me/JeevaAI_bot',
    liveLabel: 'Open Bot',
  },
  {
    title: 'HungerHub',
    categories: [commerce, frontend],
    description: 'A food ordering interface with menu search, category browsing and a shopping cart.',
    details: 'Next.js routes separate category pages from the cart and order confirmation. A Zustand store tracks quantities and recalculates the total as items change.',
    tags: ['Next.js', 'TypeScript', 'Zustand', 'Tailwind CSS'],
    image: '/HungerHubs.png',
    githubUrl: github('hungerhub'),
    liveUrl: 'https://hungerhub-psi.vercel.app/',
  },
  {
    title: 'RakshaAI',
    categories: [ai, fullStack],
    description: 'A digital safety assistant that helps people assess suspicious messages and understand possible scams.',
    details: 'The web interface presents risk assessments and suggested next steps. The Express endpoint requests structured analysis from Gemini and tries alternate models if a request fails.',
    tags: ['JavaScript', 'Node.js', 'Express', 'Gemini'],
    image: '/Raksha Ai.png',
    githubUrl: github('RakshaAI'),
    liveUrl: 'https://raksha-ai-hazel.vercel.app/',
  },
  {
    title: 'MediCare',
    categories: [frontend],
    description: 'A healthcare directory for exploring clinics, reviewing specialties and starting an appointment request.',
    details: 'JavaScript updates specialty information in place and generates a reference number in the appointment form.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/Medicare img.png',
    githubUrl: github('Medicare'),
    liveUrl: 'https://medicareservices.netlify.app/',
  },
  {
    title: 'Zyvora Furnicher',
    categories: [commerce, frontend],
    description: 'A furniture storefront with product filters, detailed product pages and a shopping cart.',
    details: 'Separate JavaScript modules handle product browsing, cart changes and checkout. Shared header and footer components keep navigation consistent across pages.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/projects/zyvora.jpg',
    githubUrl: github('Zyvora-Furnicher'),
  },
  {
    title: 'Todo List Application',
    categories: [frontend],
    description: 'A responsive task manager for creating, completing and deleting tasks across browser sessions.',
    details: 'The interface separates pending and completed work. JavaScript saves task changes in LocalStorage and restores them on the next visit.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    image: '/projects/todo.jpg',
    githubUrl: github('synent-task5-todoapp-satish'),
  },
  {
    title: 'ScholarLine',
    categories: [frontend],
    description: 'An academic services website with writing samples, service guides and a contact form.',
    details: 'React Router connects dedicated pages for research papers, dissertations and editing. Visitors can review samples before making an inquiry.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    image: '/scholarline.png',
    githubUrl: github('scholarline'),
    liveUrl: 'https://www.scholar-line.com/',
  },
  {
    title: 'Beauty Ecommerce',
    categories: [commerce, frontend],
    description: 'A beauty storefront for browsing products, saving favorites and managing a shopping cart.',
    details: 'React Router links the catalog, product details and wishlist to a checkout page with an authentication check.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    image: '/Beauty.png',
    githubUrl: github('BEAUTY'),
    liveUrl: 'https://beauty-pink.vercel.app/',
  },
];

export const featuredProjects = projects.slice(0, 6);

export function projectsFor(category) {
  if (category === 'All Projects') return projects;
  if (category === 'Featured') return featuredProjects;
  return projects.filter(project => project.categories.includes(category));
}
