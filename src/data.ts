export const profile = {
  name: 'Abhinav Vollala',
  email: 'abhinavvollala@gmail.com',
  github: 'https://github.com/abhinav-vollala',
  linkedin: 'https://linkedin.com/in/abhinav-vollala',
  roles: ['Full-Stack Developer', 'AI / ML Student', 'React Developer', 'Problem Solver'],
};

/** Put your CV in the public folder and write its file name here, e.g. 'resume.pdf'. A "Download CV" button then appears. */
export const resume = '';

export const sections = [
  ['about', 'About'],
  ['work', 'Work'],
  ['skills', 'Skills'],
  ['journey', 'Journey'],
  ['contact', 'Contact'],
] as const;

export const stats = [
  { value: 8.02, decimals: 2, label: 'CGPA' },
  { value: 4, decimals: 0, label: 'Projects' },
  { value: 2, decimals: 0, label: 'Certifications' },
  { value: 1, decimals: 0, label: 'Internship' },
];

export const featured = [
  {
    tab: 'Placement Portal',
    title: 'College Placement Portal',
    text: 'One platform where students apply for jobs, recruiters manage applicants and admins oversee the whole process.',
    points: ['Role-based login with JWT', 'Eligibility rules enforced on the server', 'Backend and frontend tests', 'CI with GitHub Actions'],
    tags: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    code: 'https://github.com/abhinav-vollala/placement-portal',
    shots: [
      { label: 'Student', file: 'portal-student-dash.png' },
      { label: 'Jobs', file: 'portal-student-jobs.png' },
      { label: 'Recruiter', file: 'portal-recruiter-dash.png' },
      { label: 'Admin', file: 'portal-admin-dash.png' },
    ],
  },
  {
    tab: 'Resume Match',
    title: 'Resume Match Maker',
    text: 'Scores a resume against a job description and explains the result, showing which skills match and which are missing.',
    points: ['Six weighted signals, no black box', 'Sentence embeddings run locally', 'PDF and DOCX parsing', '70 automated tests'],
    tags: ['FastAPI', 'Python', 'Sentence Transformers', 'scikit-learn', 'Next.js', 'TypeScript'],
    code: 'https://github.com/abhinav-vollala/ResumeMatch-AI',
    shots: [
      { label: 'Home', file: 'resume-home.png' },
      { label: 'Score', file: 'resume-result.png' },
      { label: 'Skills', file: 'resume-skills.png' },
    ],
  },
];

export type Category = 'Full-stack' | 'AI / ML';

type Project = {
  title: string;
  emoji: string;
  category: Category;
  text: string;
  tags: string[];
  /** Add the repository link here once the code is online */
  code?: string;
};

export const projects: Project[] = [
  {
    title: 'FoodForU',
    emoji: '🍔',
    category: 'Full-stack',
    text: 'Food delivery platform with real-time cart updates, user authentication and a Node.js backend connected to a React frontend.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    title: 'Diabetes Prediction',
    emoji: '🩺',
    category: 'AI / ML',
    text: 'Predicts diabetes risk with Logistic Regression and SVM, with a web interface for input and results.',
    tags: ['Python', 'scikit-learn', 'SVM', 'Flask'],
  },
];
