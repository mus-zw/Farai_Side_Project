export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'web' | 'database' | 'tools' | 'it' | 'ai' | 'soft';
  skills: string[];
  description?: string;
  badge?: string;
}

export const TECHNICAL_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning & Computer Vision',
    subtitle: 'Training, evaluating and deploying detection models',
    iconName: 'ai',
    badge: 'Core Specialization',
    skills: [
      'PyTorch',
      'Ultralytics YOLO (YOLOv8, YOLO11)',
      'RF-DETR',
      'Object Detection & Segmentation',
      'Transfer Learning',
      'Model Evaluation',
      'ONNX Runtime Web',
      'MediaPipe',
      'FiftyOne',
      'Weights & Biases',
      'TensorFlow',
    ],
    description: 'Training and evaluating detection and segmentation models in my MSc and published work, and running them in the browser in my own apps.',
  },
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'The languages I use most',
    iconName: 'code',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'PHP'],
    description: 'Python for research and data work, TypeScript for web apps, SQL for databases, and Java and PHP from coursework and tutoring.',
  },
  {
    id: 'web-fullstack',
    title: 'Web & Full-Stack Development',
    subtitle: 'Front ends, APIs and offline-first apps',
    iconName: 'web',
    skills: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'REST APIs', 'Firebase', 'IndexedDB (Dexie)', 'PWAs', 'HTML & CSS'],
    description: 'Building responsive, accessible web apps end to end, from the interface to the API and storage, as on this site and in Fitness Hub.',
  },
  {
    id: 'databases-data',
    title: 'Databases & Data Analysis',
    subtitle: 'Data modelling, SQL and exploratory analysis',
    iconName: 'database',
    skills: ['SQL Server', 'MySQL', 'Database Design', 'Data Modelling', 'EDA (Exploratory Data Analysis)'],
    description: 'Designing normalised relational databases, writing SQL queries and exploring data to find patterns and quality problems.',
  },
  {
    id: 'dev-tools',
    title: 'Development Tools & DevOps',
    subtitle: 'Version control, containerization & collaborative methodologies',
    iconName: 'tools',
    skills: ['Git', 'GitHub', 'Docker', 'Agile/Scrum', 'VS Code', 'Linux'],
    description: 'Standard version control workflows, containerized environments, test setups, and agile sprint collaboration.',
  },
  {
    id: 'it-support',
    title: 'IT Support & Systems Engineering',
    subtitle: 'Enterprise hardware, network diagnostics & systems administration',
    iconName: 'it',
    skills: [
      'Hardware/software troubleshooting',
      'OS installation',
      'Network diagnostics',
      'User account management',
      'Ticketing systems',
    ],
    description: 'Hands-on IT infrastructure support covering workstation troubleshooting, multi-OS configuration, enterprise user provisioning, and SLA ticket resolution.',
  },
  {
    id: 'soft-skills',
    title: 'Professional & Soft Skills',
    subtitle: 'Communication, project self-management & leadership',
    iconName: 'soft',
    badge: 'Core Competencies',
    skills: [
      'Independent self-management',
      'Clear technical communication',
      'Mentoring',
      'Client-facing support',
      'Team collaboration',
    ],
    description: 'Working independently on a long research project, explaining technical ideas to non-specialists, and mentoring 50+ students as a tutor.',
  },
];
