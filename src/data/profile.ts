export const profile = {
  name: 'Subhin TM',
  firstName: 'Subhin',
  lastName: 'TM',
  title: 'Full Stack Developer',
  location: 'Calicut, Kerala, India',
  email: 'subhinakshaya@gmail.com',
  phone: '+91 7012838736',
  phoneRaw: '+917012838736',
  resumeUrl:
    'https://drive.google.com/file/d/1INDrFbmWabEhAoeZu06NkwkpfrI-Nz43/view?usp=drive_link',
  roles: [
    'Full Stack Developer',
    'MERN Developer',
    'React Developer',
    'Problem Solver',
    'Software Engineer',
  ],
  bio: `Full Stack Developer with 2+ years of MERN-stack experience building scalable internal and customer-facing web applications. Skilled in React.js, Next.js, Node.js, MySQL, and MongoDB, with hands-on work across employee portals, student dashboards, real-time chat systems, and custom form builders.`,
  bioLong: `I focus on clean architecture, reusable component libraries, RESTful APIs with JWT-based authentication, and performance-driven delivery. Let's collaborate to bring your ideas to life and create impactful digital experiences.`,
  avatarHero: '/images/hero/new.png',
  avatarAbout: '/images/hero/me.png',
  socials: {
    github: 'https://github.com/SUBHIN-TM',
    linkedin: 'https://www.linkedin.com/in/subhin-tm/',
    twitter: 'https://x.com/subhintm?t=p_jfzYmU2TYT90Y9gI2flw&s=09',
    email: 'mailto:subhinakshaya@gmail.com',
  },
} as const;

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;
