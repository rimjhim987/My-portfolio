export type PastelTone = 'pink' | 'lavender' | 'butter' | 'mint' | 'peach'

export type ProjectVisualId =
  | 'recipe'
  | 'expense'
  | 'movie'
  | 'youtube-ai'
  | 'action-nest'
  | 'resume'

export interface ProjectItem {
  id: string
  number: string
  title: string
  category: string
  status: string
  pastel: PastelTone
  visualId: ProjectVisualId
  tiltClass: string
  description: string
  technologies: string[]
  features?: string[]
  repositoryName?: string
  repositoryUrl?: string
  liveUrl?: string
}

export interface SkillGroup {
  id: string
  title: string
  pastel: PastelTone
  tiltClass: string
  items: string[]
}

export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin'
  label: string
  placeholderText: string
  /** Set to a real `mailto:...` or `https://...` URL when ready. Leave empty to display placeholder state. */
  href: string
  displayValue: string
  pastel: PastelTone
}

export const portfolioConfig = {
  identity: {
    initials: 'RS',
    name: 'Rimjhim Singh',
    role: 'Frontend Developer | AI Enthusiast',
    eyebrow: 'Frontend Developer · AI Enthusiast',
    subtitle: 'Aspiring Software Developer · 2027 Graduate',
    location: 'India',
    availabilityPill: 'Open to internships & freelance',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
  ],
  ctaNavLabel: 'Let’s talk',

  hero: {
    headlineBefore: 'I build playful web experiences with ',
    headlineHighlight: 'smart ideas',
    headlineAfter: '.',
    description:
      'I’m Rimjhim Singh, an aspiring software developer and 2027 graduate exploring the space where thoughtful frontend design meets AI.',
    primaryCta: {
      label: 'See my work',
      href: '#work',
    },
    secondaryLink: {
      label: 'Open to internships + freelance',
      href: '#contact',
    },
    portraitLetter: 'R',
  },

  about: {
    sectionLabel: '01 / A little about me',
    heading: 'Logic in my code. Curiosity in my heart.',
    paragraphs: [
      'I’m a B.Tech student at Galgotias College of Engineering, focused on creating responsive frontend experiences and exploring practical AI.',
      'My current goal is to grow through an internship, collaborate on real products, and take on thoughtful freelance projects.',
    ],
    bentoCards: [
      {
        id: 'graduation',
        eyebrow: 'Graduation',
        title: '2027',
        subtitle: 'B.Tech graduation year',
        detail: 'Galgotias College of Engineering',
        pastel: 'butter' as PastelTone,
        tiltClass: '-rotate-1',
      },
      {
        id: 'focus',
        eyebrow: 'Current focus',
        title: 'Frontend Development + AI',
        subtitle: 'Interfaces, usability & applied LLMs',
        detail: 'Building responsive web apps & local AI prototypes',
        pastel: 'lavender' as PastelTone,
        tiltClass: 'rotate-1',
      },
      {
        id: 'location',
        eyebrow: 'Location & goal',
        title: 'Based in India',
        subtitle: 'Looking for internships + freelance work',
        detail: 'Ready to collaborate on real-world products',
        pastel: 'mint' as PastelTone,
        tiltClass: '-rotate-[0.75deg]',
      },
    ],
  },

  projectsSection: {
    sectionLabel: '02 / Selected work',
    heading: 'Things I’ve made with care.',
    supportingText:
      'A growing collection of frontend experiments, practical tools, and AI prototypes built while learning by doing.',
  },

  projects: [
    {
      id: 'smart-recipe-selector',
      number: '01',
      title: 'Smart Recipe Selector',
      category: 'Frontend App',
      status: 'In Progress',
      pastel: 'pink',
      visualId: 'recipe',
      tiltClass: 'md:-rotate-[0.6deg]',
      description:
        'A friendly recipe finder with search, filters, cooking details, ratings, and a place to save favorite recipes.',
      technologies: ['React', 'Tailwind CSS', 'React Router', 'Lucide React'],
      features: [
        'Search and filter recipes',
        'Cooking time and ratings',
        'Add recipes to favorites',
        'Future MySQL integration',
      ],
      repositoryName: 'react-learning-project',
      repositoryUrl: 'https://github.com/rimjhim987/react-learning-project',
    },
    {
      id: 'expense-tracker',
      number: '02',
      title: 'Expense Tracker',
      category: 'Full-Stack App',
      status: 'Completed',
      pastel: 'mint',
      visualId: 'expense',
      tiltClass: 'md:rotate-[0.7deg]',
      description:
        'A simple expense manager with cloud persistence, replacing local storage with Firebase Firestore.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Vite', 'Firebase Firestore'],
      features: [
        'Add and manage expenses',
        'Firebase Firestore storage',
        'Cloud database integration',
      ],
      repositoryName: 'expense-tracker-fullstack',
      repositoryUrl: 'https://github.com/rimjhim987/expense-tracker-fullstack',
    },
    {
      id: 'movie-explorer',
      number: '03',
      title: 'Movie Explorer',
      category: 'Frontend Practice',
      status: 'Project',
      pastel: 'butter',
      visualId: 'movie',
      tiltClass: 'md:rotate-[0.5deg]',
      description:
        'An interactive movie discovery experience with search, genre filtering, detailed views, and favorites.',
      technologies: ['React', 'Tailwind CSS', 'React Router'],
      repositoryName: 'react-projects-collection',
      repositoryUrl: 'https://github.com/rimjhim987/react-projects-collection',
    },
    {
      id: 'youtube-ai-chatbot',
      number: '04',
      title: 'YouTube AI Chatbot',
      category: 'AI Project',
      status: 'Prototype',
      pastel: 'lavender',
      visualId: 'youtube-ai',
      tiltClass: 'md:-rotate-[0.75deg]',
      description:
        'A local AI assistant that extracts video transcripts, chunks content, and answers questions using vector search.',
      technologies: ['Python', 'Streamlit', 'LangChain', 'FAISS', 'Ollama'],
      features: [
        'Transcript extraction',
        'Document chunking',
        'Vector search',
        'Local LLM with Ollama',
      ],
      repositoryName: 'youTube---chatbot',
      repositoryUrl: 'https://github.com/rimjhim987/youTube---chatbot',
    },
    {
      id: 'action-nest-ai',
      number: '05',
      title: 'ActionNestAI',
      category: 'AI Prototype',
      status: 'Exploring',
      pastel: 'peach',
      visualId: 'action-nest',
      tiltClass: 'md:-rotate-[0.5deg]',
      description:
        'A PDF companion that extracts action items, saves important media, creates reminders, and organizes information.',
      technologies: ['AI', 'PDF Processing', 'Streamlit'],
      features: [
        'Extract actions from PDFs',
        'Save important media',
        'Create reminders',
        'Organize items by category',
      ],
    },
    {
      id: 'resume-builder',
      number: '06',
      title: 'Resume Builder',
      category: 'Web App',
      status: 'Completed',
      pastel: 'pink',
      visualId: 'resume',
      tiltClass: 'md:rotate-[0.65deg]',
      description:
        'A five-page editable A4 résumé builder with structured content controls and PDF download functionality.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      repositoryName: 'Coforge-resume-builder',
      repositoryUrl: 'https://github.com/rimjhim987/Coforge-resume-builder',
    },
  ] satisfies ProjectItem[],

  skillsSection: {
    sectionLabel: '03 / My toolkit',
    heading: 'Learning, building, and staying curious.',
    supportingText:
      'These are technologies I’ve learned or worked with—not a claim of equal proficiency in every tool.',
    groups: [
      {
        id: 'frontend',
        title: 'Frontend',
        pastel: 'pink',
        tiltClass: '-rotate-[0.7deg]',
        items: [
          'HTML',
          'CSS',
          'JavaScript',
          'React.js',
          'Tailwind CSS',
          'React Router',
        ],
      },
      {
        id: 'backend-db',
        title: 'Backend & Database',
        pastel: 'mint',
        tiltClass: 'rotate-[0.65deg]',
        items: [
          'MySQL',
          'Firebase',
          'Firestore',
          'Node.js — Learning',
          'Express.js — Learning',
        ],
      },
      {
        id: 'programming-ai',
        title: 'Programming & AI',
        pastel: 'lavender',
        tiltClass: 'rotate-[0.5deg]',
        items: [
          'Python',
          'NumPy',
          'Pandas',
          'Machine Learning',
          'RAG',
          'Agentic AI',
          'LangChain',
        ],
      },
      {
        id: 'tools',
        title: 'Tools',
        pastel: 'butter',
        tiltClass: '-rotate-[0.6deg]',
        items: ['Git', 'GitHub', 'VS Code', 'Vite', 'Streamlit', 'FAISS', 'Ollama'],
      },
    ] satisfies SkillGroup[],
  },

  contact: {
    sectionLabel: '04 / Say hello',
    heading: 'Have a curious idea? Let’s make it real.',
    text: 'I’m currently looking for internship opportunities, collaborations, and meaningful freelance projects.',
    configNote: '',
    channels: [
      {
        id: 'email',
        label: 'Email',
        placeholderText: 'Add your Gmail address in portfolio config',
        href: 'mailto:singhrimjhim384@gmail.com',
        displayValue: 'singhrimjhim384@gmail.com',
        pastel: 'butter',
      },
      {
        id: 'github',
        label: 'GitHub',
        placeholderText: 'Add GitHub profile URL in portfolio config',
        href: 'https://github.com/rimjhim987',
        displayValue: '@rimjhim987',
        pastel: 'pink',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        placeholderText: 'Add LinkedIn profile URL in portfolio config',
        href: 'https://www.linkedin.com/in/rimjhim-singh-803747381/',
        displayValue: 'Rimjhim Singh',
        pastel: 'mint',
      },
    ] satisfies ContactChannel[],
  },

  footer: {
    tagline: 'Made with curiosity, code & a little bit of magic.',
  },
} as const
