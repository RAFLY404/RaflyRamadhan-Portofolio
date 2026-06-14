import {
  Code2,
  Server,
  Database,
  Wrench,
  Sparkles,
} from 'lucide-react'

export const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Flutter'],
  },
  {
    title: 'Backend',
    icon: Server,
    items: ['Node.js', 'Express.js', 'PHP', 'Laravel', '.NET Core'],
  },
  {
    title: 'Database',
    icon: Database,
    items: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
  {
    title: 'Other',
    icon: Sparkles,
    items: ['REST API', 'Authentication', 'Deployment', 'Problem Solving'],
  },
]
