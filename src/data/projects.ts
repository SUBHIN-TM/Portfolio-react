export type ProjectCategory =
  | 'Full Stack'
  | 'Frontend'
  | 'Web Design'
  | 'JavaScript';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  image: string;
  tech: string[];
  featured: boolean;
  links: {
    live?: string;
    github?: string;
    video?: string; // LinkedIn embed URL
  };
}

const img = (file: string) => `/images/projects/${file}`;

export const projects: Project[] = [
  {
    id: 'shoezilla',
    title: 'Shoe Zilla',
    category: 'Full Stack',
    tagline: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce website exclusively focused on selling branded shoes — complete with cart, checkout and order workflows.',
    image: img('shoezilla.png'),
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
    featured: true,
    links: {
      live: 'https://shoezilla.shop/',
      github: 'https://github.com/SUBHIN-TM/Shoe-Zilla',
      video:
        'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7192468058605604864?collapsed=1',
    },
  },
  {
    id: 'pickaticket',
    title: 'Pick A Ticket',
    category: 'Full Stack',
    tagline: 'Movie Ticket Booking',
    description:
      'A MERN-stack application built for individual movie theatres to simplify the ticket booking process, featuring seat selection and a robust booking flow.',
    image: img('PICKA.png'),
    tech: ['React', 'Redux', 'Node.js', 'MongoDB'],
    featured: true,
    links: {
      live: 'https://pickaticket.vercel.app/',
      github: 'https://github.com/SUBHIN-TM/PICK-A-TICKET-FRONT-END',
      video:
        'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7212327050324402176?collapsed=1',
    },
  },
  {
    id: 'weather',
    title: 'Weather Forecast App',
    category: 'Frontend',
    tagline: 'React Application',
    description:
      'An optimized cities table with names, countries and time zones. Selecting a city reveals current weather plus a detailed forecast for that location.',
    image: img('weather.png'),
    tech: ['React', 'Vite', 'REST API', 'CSS'],
    featured: true,
    links: {
      live: 'https://react-weather-app-xi-vite.vercel.app/',
      github: 'https://github.com/SUBHIN-TM/React-Weather-App',
      video:
        'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7186581415600308224?collapsed=1',
    },
  },
  {
    id: 'social-stream',
    title: 'Social Stream',
    category: 'Full Stack',
    tagline: 'MERN Social Network',
    description:
      'A fully functional social platform — post images, like and comment, update profile pictures and receive notifications. Highly responsive and mobile optimized.',
    image: img('social.jpeg'),
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    featured: true,
    links: {
      live: 'https://social-stream-wine.vercel.app/',
      github: 'https://github.com/SUBHIN-TM/Social-Stream-Front-End',
      video:
        'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7178368806774321153?collapsed=1',
    },
  },
  {
    id: 'blogapp',
    title: 'Blog App',
    category: 'Full Stack',
    tagline: 'MERN Blogging Platform',
    description:
      'A MERN-stack blogging application with authoring, publishing and reading experiences.',
    image: img('blogapp.png'),
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    featured: false,
    links: { live: 'https://blogpfc.vercel.app/' },
  },
  {
    id: 'gamestore',
    title: 'Game Store',
    category: 'Web Design',
    tagline: 'Static Showcase Site',
    description: 'A custom static website concept for a modern game store.',
    image: img('gamestore.png'),
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    links: { live: 'https://subhin-tm.github.io/Gamestore/' },
  },
  {
    id: 'exmedia',
    title: 'ExMedia',
    category: 'Frontend',
    tagline: 'React Static Design',
    description: 'A polished React static design built for the ExMedia brand.',
    image: img('EXMEDIA.png'),
    tech: ['React', 'CSS'],
    featured: false,
    links: {
      live: 'https://ex-media-gold.vercel.app/',
      github: 'https://github.com/SUBHIN-TM/ExMedia',
    },
  },
  {
    id: 'triumph',
    title: 'Triumph Motorcycle',
    category: 'Web Design',
    tagline: 'Static Web Design',
    description: 'A cinematic static landing page for Triumph Motorcycles.',
    image: img('trium.png'),
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    links: { live: 'https://subhin-tm.github.io/Triumph/' },
  },
  {
    id: 'unibic',
    title: 'Unibic',
    category: 'Web Design',
    tagline: 'Responsive Web Design',
    description: 'A responsive marketing site concept for the Unibic brand.',
    image: img('unibic.png'),
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    links: { live: 'https://subhin-tm.github.io/Unibic/' },
  },
  {
    id: 'ubisoft',
    title: 'Ubisoft',
    category: 'Web Design',
    tagline: 'Static Web Design',
    description: 'A gaming-inspired static web design tribute to Ubisoft.',
    image: img('ubisoft.png'),
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    links: { live: 'https://subhin-tm.github.io/Ubisoft/' },
  },
  {
    id: 'heromotocorp',
    title: 'Hero MotoCorp',
    category: 'Web Design',
    tagline: 'Static Web Design',
    description: 'A bold static landing page concept for Hero MotoCorp.',
    image: img('hero logo.png'),
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    links: { live: 'https://subhin-tm.github.io/Heromotocorp/' },
  },
  {
    id: 'unclejohn',
    title: 'Uncle John Icecreams',
    category: 'Web Design',
    tagline: 'Responsive Web Design',
    description: 'A playful, responsive site for Uncle John Icecreams.',
    image: img('uncle john banner.jpg'),
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    links: { live: 'https://subhin-tm.github.io/UncleJohn/' },
  },
  {
    id: 'pebble',
    title: 'Pebble',
    category: 'Web Design',
    tagline: 'Static Web Design',
    description: 'A minimalist static web design concept named Pebble.',
    image: img('pebble.png'),
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    links: { live: 'https://subhin-tm.github.io/Pebble/' },
  },
  {
    id: 'memorygame',
    title: 'Image Mapping Game',
    category: 'JavaScript',
    tagline: 'DOM Application',
    description: 'A browser memory game built with DOM manipulation.',
    image: img('ImageMappingGame.png'),
    tech: ['JavaScript', 'DOM', 'CSS'],
    featured: false,
    links: { live: 'https://subhin-tm.github.io/MemoryGame/' },
  },
];

export const projectCategories: ('All' | ProjectCategory)[] = [
  'All',
  'Full Stack',
  'Frontend',
  'Web Design',
  'JavaScript',
];
