export interface Skill {
  name: string;
  icon: string; // path or URL
  level: number; // 0-100 (used for orbit weighting / sizing)
}

export interface SkillCategory {
  key: string;
  label: string;
  accent: string; // hex used for the cluster glow
  skills: Skill[];
}

const local = (file: string) => `/images/skills/${file}`;
const si = (slug: string, color = 'white') =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

export const skillCategories: SkillCategory[] = [
  {
    key: 'frontend',
    label: 'Frontend',
    accent: '#7c5cff',
    skills: [
      { name: 'React', icon: local('react.png'), level: 95 },
      { name: 'Next.js', icon: si('nextdotjs'), level: 85 },
      { name: 'TypeScript', icon: local('typescript.png'), level: 88 },
      { name: 'JavaScript', icon: local('js.png'), level: 95 },
      { name: 'Redux Toolkit', icon: local('redux.svg'), level: 85 },
      { name: 'TanStack Query', icon: si('reactquery'), level: 80 },
      { name: 'Zod', icon: si('zod'), level: 78 },
      { name: 'Material-UI', icon: si('mui', '00B0FF'), level: 88 },
      { name: 'Tailwind', icon: local('tailwind.svg'), level: 90 },
      { name: 'Bootstrap', icon: local('bootstrap.png'), level: 85 },
      { name: 'HTML', icon: local('html.svg'), level: 95 },
      { name: 'CSS', icon: local('css.svg'), level: 92 },
      { name: 'jQuery', icon: local('jquery-mobile-seeklogo.com.svg'), level: 75 },
      { name: 'Handlebars', icon: local('handlebars-1.svg'), level: 70 },
    ],
  },
  {
    key: 'backend',
    label: 'Backend',
    accent: '#22d3ee',
    skills: [
      { name: 'Node.js', icon: local('node-node-js-seeklogo.com.svg'), level: 90 },
      { name: 'Express.js', icon: local('express.png'), level: 90 },
      { name: 'NestJS', icon: si('nestjs', 'E0234E'), level: 72 },
      { name: 'Socket.IO', icon: si('socketdotio'), level: 85 },
      { name: 'JWT', icon: si('jsonwebtokens'), level: 85 },
      { name: 'C', icon: local('c-programming-language-seeklogo.com.svg'), level: 70 },
    ],
  },
  {
    key: 'database',
    label: 'Database',
    accent: '#34d399',
    skills: [
      { name: 'MongoDB', icon: local('database.png'), level: 88 },
      { name: 'MySQL', icon: local('mysql.png'), level: 85 },
      { name: 'PostgreSQL', icon: si('postgresql', '4169E1'), level: 75 },
    ],
  },
  {
    key: 'cloud',
    label: 'Cloud',
    accent: '#fbbf24',
    skills: [
      { name: 'AWS', icon: local('aws.svg'), level: 75 },
      { name: 'Cloudflare', icon: local('cloud.svg'), level: 78 },
      { name: 'Vercel', icon: local('vercel.svg'), level: 85 },
    ],
  },
  {
    key: 'devops',
    label: 'DevOps',
    accent: '#f472b6',
    skills: [
      { name: 'Nginx', icon: local('nginx-1.svg'), level: 78 },
      { name: 'Git', icon: local('git.svg'), level: 90 },
    ],
  },
  {
    key: 'tools',
    label: 'Tools',
    accent: '#60a5fa',
    skills: [
      { name: 'Postman', icon: local('postman.svg'), level: 85 },
      { name: 'npm', icon: local('npm-node-package-manager.svg'), level: 88 },
    ],
  },
  {
    key: 'uiux',
    label: 'UI / UX',
    accent: '#c084fc',
    skills: [{ name: 'Figma', icon: local('figma.png'), level: 80 }],
  },
  {
    key: 'ai',
    label: 'AI',
    accent: '#a3e635',
    skills: [{ name: 'Ollama (RAG)', icon: si('ollama'), level: 70 }],
  },
];

// Flat list for the skill galaxy / orbit visualization
export const allSkills = skillCategories.flatMap((c) =>
  c.skills.map((s) => ({ ...s, category: c.label, accent: c.accent }))
);
