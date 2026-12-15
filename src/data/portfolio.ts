export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'education'
  | 'contact'

export const PROFILE = {
  name: 'Your Name', // EDIT: replace with your name
  headline: 'BUILDING INTELLIGENCE.\nCREATING EXPERIENCES.',
  subtitle: 'AI & Data Science Student | Developer | Technology Enthusiast',
  intro:
    "I'm an AI & Data Science student who loves turning ideas into intelligent, interactive products. I enjoy building at the intersection of machine learning, software engineering, and thoughtful design — creating experiences that feel as good as they work.",
  about: [
    'Currently pursuing a B.Tech in Artificial Intelligence and Data Science, where I explore how data and intelligent systems can solve real-world problems.',
    'My interests span AI, software development, and emerging technologies — from training models to crafting polished user interfaces.',
    'My goal is to build meaningful products that combine technical depth with human-centered design, and to keep learning by shipping real work.',
  ],
  degree: 'B.Tech Artificial Intelligence and Data Science',
  college: 'Coimbatore Institute of Engineering and Technology',
  email: 'your.email@example.com', // EDIT
  github: 'https://github.com/your-username', // EDIT
  linkedin: 'https://www.linkedin.com/in/your-username', // EDIT
}

export type Skill = {
  name: string
  category: 'Languages' | 'Web & App' | 'AI & Data' | 'Tools'
  note: string
  color: string
}

export const SKILLS: Skill[] = [
  { name: 'Python', category: 'Languages', note: 'Scripting, data work, and ML workflows.', color: '#4B8BBE' },
  { name: 'Java', category: 'Languages', note: 'Object-oriented programming and problem solving.', color: '#E76F00' },
  { name: 'C', category: 'Languages', note: 'Foundations of programming and systems thinking.', color: '#A8B9CC' },
  { name: 'HTML', category: 'Web & App', note: 'Semantic, accessible structure for the web.', color: '#E44D26' },
  { name: 'CSS', category: 'Web & App', note: 'Responsive layouts and visual polish.', color: '#1572B6' },
  { name: 'JavaScript', category: 'Web & App', note: 'Interactive, dynamic web experiences.', color: '#F7DF1E' },
  { name: 'React', category: 'Web & App', note: 'Component-driven interfaces and SPAs.', color: '#61DAFB' },
  { name: 'Flutter', category: 'Web & App', note: 'Cross-platform mobile app development.', color: '#54C5F8' },
  { name: 'SQL', category: 'AI & Data', note: 'Querying and working with relational data.', color: '#336791' },
  { name: 'Machine Learning', category: 'AI & Data', note: 'Building models that learn from data.', color: '#A78BFA' },
  { name: 'Data Science', category: 'AI & Data', note: 'Analysis, visualization, and insight.', color: '#34D399' },
  { name: 'Git & GitHub', category: 'Tools', note: 'Version control and collaboration.', color: '#F05032' },
]

export type Project = {
  id: string
  title: string
  tagline: string
  description: string
  stack: string[]
  github: string
  demo: string
  accent: string
  image: string
}

export const PROJECTS: Project[] = [
  {
    id: 'nexus-ai',
    title: 'NEXUS AI',
    tagline: 'AI-powered chatbot',
    description:
      'An AI-powered chatbot project designed to deliver helpful, conversational responses. Built to explore natural language interaction and practical AI integration in a user-friendly interface.',
    stack: ['Python', 'AI/ML', 'NLP', 'API Integration'],
    github: 'https://github.com/your-username/nexus-ai', // EDIT
    demo: '#', // EDIT: add live demo link or leave as '#'
    accent: '#6EA8FF',
    image: '/projects/nexus-ai.svg',
  },
  {
    id: 'gatherly',
    title: 'Gatherly',
    tagline: 'Connect. Share. Collaborate.',
    description:
      'An interactive communication and media-sharing application focused on bringing people together. Designed around smooth sharing, real-time interaction, and a clean, approachable experience.',
    stack: ['Flutter', 'Real-time', 'Media Sharing', 'UI/UX'],
    github: 'https://github.com/your-username/gatherly', // EDIT
    demo: '#', // EDIT
    accent: '#A78BFA',
    image: '/projects/gatherly.svg',
  },
  {
    id: 'student-success',
    title: 'Student Success Predictor',
    tagline: 'Machine learning prediction',
    description:
      'A machine learning project that predicts student success using data-driven features. Built to practice the end-to-end ML workflow — from data preparation and modeling to evaluation and insights.',
    stack: ['Python', 'Machine Learning', 'Data Science', 'Pandas'],
    github: 'https://github.com/your-username/student-success-predictor', // EDIT
    demo: '#', // EDIT
    accent: '#34D399',
    image: '/projects/student-success.svg',
  },
]

export const EDUCATION = {
  degree: 'B.Tech in Artificial Intelligence and Data Science',
  college: 'Coimbatore Institute of Engineering and Technology',
  period: '2022 — 2026 (Editable)', // EDIT
  coursework: [
    'Machine Learning',
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Artificial Intelligence',
    'Data Science & Analytics',
    'Web & Mobile Development',
  ],
  timeline: [
    {
      title: 'B.Tech AI & Data Science',
      place: 'Coimbatore Institute of Engineering and Technology',
      time: 'Current',
      detail: 'Building a strong foundation in AI, data science, and software development.',
    },
    {
      title: 'Projects & Hands-on Learning',
      place: 'Independent & Academic',
      time: 'Ongoing',
      detail: 'Applying concepts through real projects in ML, web, and app development.',
    },
    {
      title: 'Exploring Emerging Tech',
      place: 'Continuous growth',
      time: 'Always',
      detail: 'Staying curious about new tools, frameworks, and intelligent systems.',
    },
  ],
}

export const NAV_ITEMS: { id: SectionId; label: string; hint: string }[] = [
  { id: 'home', label: 'Home', hint: 'Main room' },
  { id: 'about', label: 'About', hint: 'Monitor 1' },
  { id: 'projects', label: 'Projects', hint: 'Monitor 2' },
  { id: 'skills', label: 'Skills', hint: 'Hologram' },
  { id: 'education', label: 'Education', hint: 'Bookshelf' },
  { id: 'contact', label: 'Contact', hint: 'Terminal' },
]
