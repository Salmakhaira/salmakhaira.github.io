// Everything about you that is not a project lives here.
// Edit text in this file; the pages pick it up automatically.

export const site = {
  name: 'Salma Khaira Almuna',
  shortName: 'Salma Khaira',
  initials: 'SK',
  role: 'Data Analyst & BI Developer',
  location: 'Jakarta, Indonesia',
  email: 'khairaalmuna8@gmail.com',
  github: 'https://github.com/Salmakhaira',
  linkedin: 'https://linkedin.com/in/salmakhaira',
  cv: '/CV_Salma_Khaira_Almuna.pdf',
  url: 'https://salmakhaira.github.io',
  description:
    'Salma Khaira Almuna — Data Analyst & BI Developer in Jakarta. Dashboards, reporting systems and data automation with Python, SQL, Looker Studio, Power BI, Tableau and Next.js + Supabase.',
  intro:
    'I turn raw data into meaningful insights, intuitive dashboards, and reliable reporting solutions that help businesses understand their performance and make better decisions',
  availability: 'On-site · hybrid · remote',
  heroChips: ['Looker Studio · Power BI', 'Python · SQL', 'Excel · Power Query'],
};

/** mailto link built from site.email — opens the visitor's default email app. */
export const mailto = `mailto:${site.email}`;

export const ribbon = [
  'Dashboard Development',
  'Data Cleaning',
  'KPI Reporting',
  'Data Automation',
  'Machine Learning',
  'Data & Web Solutions',
];

export type Capability = {
  title: string;
  text: string;
  proof: string;
  icon: 'chart' | 'flow' | 'brain' | 'screen';
};

export const capabilities: Capability[] = [
  {
    title: 'BI & Dashboards',
    text: 'Developing interactive dashboards and performance reports that turn business data into actionable insights',
    proof: 'Project: Procurement Analytics · Market Size · British Airways',
    icon: 'chart',
  },
  {
    title: 'Data Cleaning & Automation',
    text: 'Cleaning, transforming, and integrating data from multiple sources while automating repetitive reporting workflows to improve data accuracy and efficiency',
    proof: 'Project: Procurement Analytics · Branch Sales · Market Size',
    icon: 'flow',
  },
  {
    title: 'Machine Learning & Predictive Analytics',
    text: 'Applying machine learning and predictive models to identify patterns, understand user behavior, and solve analytical problems',
    proof: 'Project: Product Recommender · Crowd Counting',
    icon: 'brain',
  },
  {
    title: 'Data & Web Solutions',
    text: 'Developing data-driven applications with database integration, automated workflows, validation, and reporting features',
    proof: 'Project: Branch Sales · Market Size · Bendahara',
    icon: 'screen',
  },
];

export const experience = [
  {
    period: 'Aug 2026 – Present',
    company: 'PT Traktor Nusantara',
    role: 'Data Analyst Intern',
    location: 'Jakarta',
    points: [
      'Built a web system for weekly branch sales reporting with weekly locks, reason-required revisions and an automatic national recap.',
      'Rebuilt reporting formulas as one engine, verified 159/159 against the original workbook.',
      'Built a spare-part market size dashboard and calculator with automatic actual-sales sync.',
    ],
  },
  {
    period: 'Mar 2026 – Apr 2026',
    company: 'DataAnnotation.Tech',
    role: 'Data Annotator',
    location: 'Remote',
    points: [
      'Evaluated 100+ AI-generated responses for accuracy, clarity, relevance and consistency against quality guidelines.',
      'Compared AI-generated outputs to identify inconsistencies and opportunities for improvement.',
    ],
  },
  {
    period: 'Feb 2025 – Feb 2026',
    company: 'PT Tangkas Cipta Optimal (TACO)',
    role: 'Data Analyst Intern — Procurement',
    location: 'Jakarta',
    points: [
      'Built procurement dashboards from 30,000+ records covering PR, PO, GR, SLA and vendor performance.',
      'Gathered requirements from 20+ stakeholders; analytical views for 500+ vendors.',
      'Automated data pulling, merging and cleaning with Python, cutting the reporting cycle from about a day to 30–60 minutes.',
    ],
  },
];

export const stats = [
  { v: '≤ 1 hr', l: 'Reporting cycle, down from ~1 day' },
  { v: '30K+', l: 'Procurement records analysed' },
  { v: '500+', l: 'Vendors covered' },
  { v: '20+', l: 'Stakeholders engaged' },
];

export const education = {
  school: 'BINUS University',
  degree: 'Bachelor of Computer Science — Data Science',
  years: '2022 – 2026',
  gpa: '3.32 / 4.00',
  text: "I'm a Computer Science graduate specializing in Data Science from BINUS University. I work across data analysis, business intelligence, and reporting automation, with hands-on experience turning complex business data into actionable insights and practical solutions. Beyond analytics, I enjoy building data-driven applications that solve real-world problems.",
};

export const research = [
  {
    title: 'Optimizing Cardiovascular Disease Risk Assessment with Machine Learning Models',
    meta: 'Co-author & presenter · The 5th ICE3IS International Conference',
    text: 'Data preprocessing, EDA, feature engineering, model development and evaluation to identify the best-performing model.',
  },
];

export const tools = [
  'Python',
  'SQL',
  'Excel',
  'Looker Studio',
  'Power BI',
  'Tableau',
  'Next.js',
  'Supabase',
  'Streamlit',
  'TensorFlow',
];

export const certifications = [
  { name: 'Google Data Analytics', meta: 'Google · Jul 2026', href: 'https://coursera.org/share/8e6fcb05c1dffd3c61abe81c75cf024a' },
  { name: 'Data Science Foundation', meta: 'Udemy · Aug 2024', href: 'https://www.udemy.com/certificate/UC-b49ea6ad-8c83-4486-885a-ff4fd61565eb/' },
  { name: 'Data Analysis with Python', meta: 'freeCodeCamp · Jul 2024', href: 'https://freecodecamp.org/certification/Sal81/data-analysis-with-python-v7' },
  { name: 'AWS Cloud Engineer Talent Scouting', meta: 'Kemkominfo · May 2024', href: 'https://www.credly.com/badges/376c5222-6493-4dac-8039-433697c713a0/linked_in_profile' },
  { name: 'Fundamentals of Deep Learning', meta: 'NVIDIA · May 2024' },
];
