export interface Skill {
  name: string;
  /** Logo path or URL. Omit to show a lettered badge instead. */
  icon?: string;
}

export interface SkillCategory {
  key: string;
  label: string;
  accent: string; // hex used for the cluster glow
  skills: Skill[];
}

const local = (file: string) => `/images/skills/${file}`;
const si = (slug: string, color = 'white') => `https://cdn.simpleicons.org/${slug}/${color}`;

// Matches the "Skills" section of the CV, plus tools used in the
// TrackFleet and Parppidam repos (React Native, Prisma, MapLibre, Recharts).
export const skillCategories: SkillCategory[] = [
  {
    key: 'languages',
    label: 'Languages',
    accent: '#3178c6',
    skills: [
      { name: 'TypeScript', icon: local('typescript.png') },
      { name: 'JavaScript', icon: local('js.png') },
      { name: 'HTML5', icon: local('html.svg') },
      { name: 'CSS3', icon: local('css.svg') },
      { name: 'SQL' },
    ],
  },
  {
    key: 'frontend',
    label: 'Frontend',
    accent: '#7c5cff',
    skills: [
      { name: 'React', icon: local('react.png') },
      { name: 'Next.js', icon: si('nextdotjs') },
      { name: 'React Native', icon: si('react', '61DAFB') },
      { name: 'Tailwind CSS', icon: local('tailwind.svg') },
      { name: 'Material UI', icon: si('mui', '00B0FF') },
      { name: 'Framer Motion' },
    ],
  },
  {
    key: 'state',
    label: 'State & Data',
    accent: '#a78bfa',
    skills: [
      { name: 'Redux Toolkit', icon: local('redux.svg') },
      { name: 'TanStack Query', icon: si('reactquery') },
      { name: 'Zod', icon: si('zod') },
      { name: 'Formik & Yup' },
      { name: 'Socket.IO', icon: si('socketdotio') },
    ],
  },
  {
    key: 'dataviz',
    label: 'Maps & Charts',
    accent: '#22d3ee',
    skills: [
      { name: 'ApexCharts' },
      { name: 'Recharts' },
      { name: 'MapLibre', icon: si('maplibre') },
    ],
  },
  {
    key: 'backend',
    label: 'Backend',
    accent: '#34d399',
    skills: [
      { name: 'Node.js', icon: local('node-node-js-seeklogo.com.svg') },
      { name: 'Express', icon: local('express.png') },
      { name: 'NestJS', icon: si('nestjs', 'E0234E') },
      { name: 'REST APIs' },
      { name: 'JWT Auth', icon: si('jsonwebtokens') },
      { name: 'Prisma', icon: si('prisma') },
    ],
  },
  {
    key: 'databases',
    label: 'Databases',
    accent: '#fbbf24',
    skills: [
      { name: 'MySQL', icon: local('mysql.png') },
      { name: 'PostgreSQL', icon: si('postgresql', '4169E1') },
      { name: 'MongoDB', icon: local('database.png') },
    ],
  },
  {
    key: 'cloud',
    label: 'Cloud & Tools',
    accent: '#f472b6',
    skills: [
      { name: 'Git', icon: local('git.svg') },
      { name: 'AWS S3', icon: local('aws.svg') },
      { name: 'Linux VPS', icon: si('linux') },
      { name: 'Nginx', icon: local('nginx-1.svg') },
      { name: 'Vercel', icon: local('vercel.svg') },
      { name: 'Postman', icon: local('postman.svg') },
    ],
  },
  {
    key: 'ai',
    label: 'AI',
    accent: '#a3e635',
    skills: [
      { name: 'Ollama', icon: si('ollama') },
      { name: 'RAG' },
      { name: 'ChromaDB' },
      { name: 'Embeddings' },
    ],
  },
];

// Flat list for the grid
export const allSkills = skillCategories.flatMap((c) =>
  c.skills.map((s) => ({ ...s, category: c.label, accent: c.accent }))
);
