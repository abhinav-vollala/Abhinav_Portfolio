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
  { value: 3, decimals: 0, label: 'Certifications' },
  { value: 1, decimals: 0, label: 'Internship' },
];

export const featured = [
  {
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
    title: 'ServiceDesk AI',
    text: 'An IT service desk where employees raise tickets or ask an AI assistant, agents get AI help, and a local workflow engine routes tickets, tracks SLA clocks and escalates with admin approval.',
    points: ['Workflow engine with SLA pause, retries, crash recovery and duplicate-run protection', 'Admin approval for Critical escalation; automation never overrides a person', 'Answers quoted from uploaded PDFs with page citations, or it says it does not know', '524 backend and 92 frontend tests, plus a held-out evaluation set'],
    tags: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'React', 'Tailwind CSS'],
    code: 'https://github.com/abhinav-vollala/servicedesk-ai',
    shots: [
      { label: 'AI assistant', file: 'servicedesk-assistant.png' },
      { label: 'Agent view', file: 'servicedesk-agent.png' },
      { label: 'Workflow history', file: 'servicedesk-workflow.png' },
      { label: 'Approvals', file: 'servicedesk-approvals.png' },
      { label: 'Admin', file: 'servicedesk-dashboard.png' },
    ],
  },
  {
    title: 'FoodForU',
    text: 'A food delivery platform where you order, check out with coupons and watch your rider move on a live map, while admins run the kitchen from a live order board.',
    points: ['Server-side pricing with coupons, tips and GST', 'Live rider map and ETA over Socket.IO', 'Admin dashboard, order board and menu management', 'End-to-end API tests'],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    code: 'https://github.com/abhinav-vollala/FoodForU',
    shots: [
      { label: 'Home', file: 'foodforu-home.png' },
      { label: 'Menu', file: 'foodforu-menu.png' },
      { label: 'Checkout', file: 'foodforu-checkout.png' },
      { label: 'Live tracking', file: 'foodforu-tracking.png' },
      { label: 'Admin', file: 'foodforu-admin.png' },
    ],
  },
  {
    title: 'ResumeMatch AI',
    text: 'Upload a resume, paste a job description, and see a match score out of 100, the skills you have and miss, and the reasons behind the number.',
    points: ['Six weighted signals, including sentence embeddings and TF-IDF', 'PDF and DOCX parsing with matched and missing skills', 'Language model runs locally, no external AI API', 'FastAPI backend with a Next.js frontend'],
    tags: ['FastAPI', 'Python', 'Sentence Transformers', 'scikit-learn', 'Next.js', 'TypeScript'],
    code: 'https://github.com/abhinav-vollala/ResumeMatch-AI',
    shots: [
      { label: 'Home', file: 'resume-home.png' },
      { label: 'Upload', file: 'resume-upload.png' },
      { label: 'Match score', file: 'resume-result.png' },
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

/** Smaller projects. While this is empty the "More projects" block is hidden. */
export const projects: Project[] = [];
