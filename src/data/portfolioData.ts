export type ProjectCategory = 'all' | 'agents' | 'ml' | 'bi' | 'opensource';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  context: string;
  year: string;
  stack: string[];
  span: 'wide' | 'standard';
  image?: string;
  imageAlt?: string;
  diagramType?: 'invoice' | 'sanyam' | 'repository' | 'vaani' | 'foodmatrix' | 'isotherm' | 'autopatch';
  summary: string;
  challenge: string;
  approach: string[];
  outcomes?: string[];
  links: { label: string; href: string }[];
}

export interface ExperienceItem {
  index: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  link?: { label: string; href: string };
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  label?: string;
  credentialId?: string;
  href?: string;
}

export interface AdditionalWorkItem {
  title: string;
  category?: string;
  note?: string;
  href: string;
}

export interface ArticleItem {
  id: string;
  index: string;
  title: string;
  publication: string;
  topic: string;
  summary: string;
  keyTakeaways: string[];
  tools: string[];
  href: string;
}

export interface ToolkitGroup {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Kanak Baghel',
  role: 'Data Analytics · Machine Learning · AI Agents',
  location: 'Faridabad, Haryana, India',
  email: 'kanak.bgl704@gmail.com',
  links: {
    github: 'https://github.com/Kanakbaghel',
    githubRepos: 'https://github.com/Kanakbaghel?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/kanakbaghel/',
    kaggle: 'https://www.kaggle.com/datasets/kanakbaghel/hospital-management-dataset',
    sanyamLive: 'https://sanyam-learn.vercel.app/',
  },
  proofStats: [
    {
      value: '99.29%',
      label: 'IIT Guwahati PG score',
      detail: 'Data Science & Business Analytics with GenAI',
    },
    {
      value: '3',
      label: 'Internships',
      detail: 'TechNest, Foresight BI & upSkill Campus',
    },
    {
      value: '5',
      label: 'Hackathons & datathons',
      detail: 'WiD, IndoML, FortyGuard, AWS & Code For Humanity',
    },
    {
      value: '8',
      label: 'Certifications',
      detail: 'IIT Guwahati, IBM, Quantium, Deloitte & more',
    },
  ],
};

export const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'agents', label: 'AI Agents & Apps' },
  { id: 'ml', label: 'Analytics & ML' },
  { id: 'opensource', label: 'Open Data & Code' },
];

export const MARQUEE_TERMS = [
  'Data Analytics & BI',
  'AI Agents & Strands SDK',
  'Financial Investment Analysis',
  'Open-Source Learning Repository',
  'SQL & Power BI Dashboards',
  'Machine Learning & NLP',
  'Supply Chain Optimization',
  'Healthcare Analytics',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'foodmatrix',
    index: '01',
    title: 'FoodMatrix',
    subtitle: 'Global food trade and food security analytics using FAOSTAT data, ML, Power BI, and Tableau.',
    category: 'ml',
    categoryLabel: 'ML & Datathons',
    context: 'Women in Data Datathon 2026',
    year: 'Aug – Sep 2026',
    stack: ['Python', 'SQL', 'Random Forest', 'XGBoost', 'Power BI', 'Tableau'],
    span: 'standard',
    diagramType: 'foodmatrix',
    summary: 'A study of staple cereal trade risk using FAOSTAT bilateral data (2005–2024), combining supplier concentration, diversification and network centrality into a risk index.',
    challenge:
      'Understanding import and export dependency across global food trade requires combining multi-source FAOSTAT data with clear visual analysis.',
    approach: [
      'Role: coordination, business framing, and Power BI dashboards.',
      'Team stack included Python, SQL, Random Forest, XGBoost, Power BI, and Tableau.',
    ],
    outcomes: [
      'Uzbekistan sources 99.2% of its wheat from Kazakhstan and Tajikistan, while Kazakhstan imports 99.9% of its own wheat from Russia.',
      'Egypt’s wheat partner concentration (HHI) rose from 0.33 to 0.50 after 2022.',
      'Most of the apparent rise in global risk came from new countries entering the sample: the balanced panel stayed nearly flat (0.251 to 0.263).',
    ],
    links: [
      { label: 'View GitHub Repository', href: 'https://github.com/Kanakbaghel/FoodMatrix_Datathon' },
    ],
  },
  {
    id: 'foresight-forggith-bi',
    index: '02',
    title: 'Foresight BI: Forggith Sales Case',
    subtitle: 'Power BI and Excel reporting on distributor sales data for the Forggith case.',
    category: 'ml',
    categoryLabel: 'BI & Analytics',
    context: 'Foresight BI & Analytics Internship',
    year: 'Jul 2025',
    stack: ['Power BI', 'Excel', 'DAX'],
    span: 'standard',
    image: '/src/assets/images/work_pharma_analytics_1798523605296.webp',
    imageAlt: 'Overhead flat-lay of crisp research sheets, silver ruler, and geometric cobalt blue bar chart graphic',
    summary:
      'Power BI and Excel work on distributor sales data for the Forggith case during the Foresight BI & Analytics remote internship.',
    challenge:
      'Turning distributor sales data into structured business intelligence dashboards.',
    approach: [
      'Prepared and modeled distributor sales data in Excel and Power BI.',
      'Published the internship deliverables in a public GitHub repository.',
    ],
    outcomes: [
      'Delivered a data dictionary, Power Query preparation, data model, DAX KPIs and report pages.',
      'Tracked revenue YTD, same period last year, month-on-month change and target achievement.',
    ],
    links: [
      { label: 'View GitHub Repository', href: 'https://github.com/Kanakbaghel/Foresight-PowerBI-Internship' },
    ],
  },
  {
    id: 'ecommerce-shipping-analytics',
    index: '03',
    title: 'E-Commerce Shipping Analytics',
    subtitle: 'End-to-end exploratory analysis and predictive modeling of e-commerce shipping data.',
    category: 'ml',
    categoryLabel: 'BI & Analytics',
    context: 'TechNest Internship · Medium',
    year: '2025',
    stack: ['Python', 'Jupyter', 'EDA', 'Feature Engineering'],
    span: 'standard',
    image: '/src/assets/images/work_ecommerce_shipping_1798523604623.webp',
    imageAlt: 'Minimalist matte white and stone shipping parcels with a thin cobalt blue band',
    summary:
      'An end-to-end Jupyter Notebook covering data loading, exploratory analysis, feature engineering, predictive modeling, and visualization on e-commerce shipping data.',
    challenge:
      'Analyzing fulfillment data requires checking warehouse distributions, shipping modes, weights, and delivery outcomes in a repeatable workflow.',
    approach: [
      'Performed data loading, EDA, feature engineering, predictive modeling, and visualization in Jupyter Notebook.',
      'Published an accompanying walkthrough on Medium.',
    ],
    outcomes: [
      'Analysed 10,999 shipping records.',
      'Random Forest reached 69% test accuracy against 64% for Logistic Regression.',
      'For late deliveries, Random Forest scored 88% precision and 56% recall.',
    ],
    links: [
      { label: 'View GitHub Repository', href: 'https://github.com/Kanakbaghel/Data_Science_Project' },
      {
        label: 'Read on Medium',
        href: 'https://medium.com/@baghelkanak52/building-an-end-to-end-data-science-project-analyzing-e-commerce-shipping-data-fd940b04ecd2',
      },
    ],
  },
  {
    id: 'supply-chain-optimization',
    index: '04',
    title: 'Supply Chain Optimization',
    subtitle: 'Linear programming model for profit maximization using PuLP and SciPy.',
    category: 'ml',
    categoryLabel: 'ML & Datathons',
    context: 'TechNest Internship · Medium',
    year: '2025',
    stack: ['Python', 'PuLP', 'SciPy', 'Pandas'],
    span: 'standard',
    image: '/src/assets/images/work_supply_chain_1798523605358.webp',
    imageAlt: 'Aerial architectural view of geometric shipping containers with a cobalt blue focal line',
    summary: 'A linear programming model in Python that chooses production and sales quantities across 100 SKUs to maximize profit under lead-time and other constraints.',
    challenge: 'Limited lead time and stock have to be allocated across products with different margins and costs.',
    approach: [
      'Modeled revenue, manufacturing cost, shipping cost and capacity limits as a linear program using PuLP and SciPy.',
      'Documented the approach in a Medium article alongside the GitHub repository.',
    ],
    outcomes: [
      'Optimal solution with $63,383 profit on $104,015 revenue across the modeled SKUs.',
      'Lead time was fully used (10,000 of 10,000), making it the binding constraint.',
    ],
    links: [
      { label: 'View GitHub Repository', href: 'https://github.com/Kanakbaghel/Optimization_Model' },
      {
        label: 'Read on Medium',
        href: 'https://medium.com/@baghelkanak52/solving-real-world-supply-chain-problems-with-python-my-technest-optimization-project-5fd5d081f997',
      },
    ],
  },
  {
    id: 'vaani-noise-detection',
    index: '05',
    title: 'Vaani Noise Event Detection',
    subtitle: 'Timestamped noise-event detection across Indian-language speech recordings for IndoML 2026.',
    category: 'ml',
    categoryLabel: 'ML & Datathons',
    context: 'IndoML 2026 Datathon · Team Lead',
    year: 'Sep – Oct 2026',
    stack: ['Python', 'Audio EDA', 'Data Pipeline', 'Team Lead'],
    span: 'standard',
    diagramType: 'vaani',
    summary:
      'A team project to detect noises such as horns, barking, and doorbells in Indian-language speech recordings, with start and end timestamps.',
    challenge:
      'Detecting background sound events with accurate start and end timestamps across Indian-language speech recordings requires unified annotations and consistent audio data preparation.',
    approach: [
      'Role: team lead, data pipeline, annotation unification, EDA, coordination, and submission tracking.',
      'Focused on unifying annotations and exploring audio recordings for horn, barking, and doorbell event timestamps.',
    ],
    outcomes: [
      'Phase 2 team leaderboard: combined score 0.922 (Event F1 0.301 + Segment Dice 0.621).',
    ],
    links: [
      { label: 'View GitHub Repository', href: 'https://github.com/Kanakbaghel/Vaani-Noise_Event_Detection' },
    ],
  },
  {
    id: 'data-science-journey',
    index: '06',
    title: 'The Data Science Journey',
    subtitle: 'Module-by-module GitHub repository of notes, notebooks, scripts, datasets, and cheat sheets.',
    category: 'opensource',
    categoryLabel: 'Open Data & Code',
    context: 'Public GitHub Repository',
    year: 'Ongoing',
    stack: ['Math & Stats', 'Python', 'R', 'SQL', 'Power BI', 'ML'],
    span: 'standard',
    diagramType: 'repository',
    summary:
      'A public, collaborative module-by-module learning repository containing notes, notebooks, scripts, datasets, cheat sheets, and curated learning links covering Math & Statistics, Python, R, SQL, Power BI, Machine Learning, Deep Learning (in progress), and GenAI (in progress).',
    challenge:
      'Organizing foundational data science notes, scripts, practice datasets, and reference links into one structured repository.',
    approach: [
      '01. Math & Statistics — descriptive and inferential statistics, hypothesis testing.',
      '02. Python — basics, NumPy, packages, and Titanic dataset analysis.',
      '03. R — data cleaning, analysis, and visualization.',
      '04. SQL — fundamentals, joins, constraints, and functions.',
      '05. Power BI — datasets and projects including an inventory dashboard.',
      '06. Machine Learning — classification and unsupervised learning algorithms.',
      '07–08. Deep Learning & GenAI — marked in progress.',
    ],
    links: [
      { label: 'Open Repository', href: 'https://github.com/Kanakbaghel/The_Data_Science_Journey' },
    ],
  },
  {
    id: 'sanyam',
    index: '07',
    title: 'Sanyam',
    subtitle: 'Bilingual daily practice platform designed to curb screen addiction through meaningful short rounds.',
    category: 'agents',
    categoryLabel: 'AI Agents & Apps',
    context: 'Built for the Code For Humanity hackathon',
    year: 'Jul 2026',
    stack: ['English & Hindi', 'Web App', 'Gamification'],
    span: 'standard',
    diagramType: 'sanyam',
    summary:
      'Built for the Code For Humanity hackathon, Sanyam is a daily practice platform tailored by age, interests, and life stage. Users play 2, 5, or 10 minute rounds in maths, logic, science, English, and general knowledge, challenge friends with the same questions, and earn points, streaks, and badges in English and Hindi.',
    challenge:
      'Habitual scrolling drains attention without offering satisfying mental engagement; learners need lightweight alternatives built for diverse age groups and languages.',
    approach: [
      'Built for the Code For Humanity hackathon across short 2, 5, and 10 minute challenge sessions.',
      'Organized five subject tracks: maths, logic, science, English, and general knowledge.',
      'Included English and Hindi support, friend challenges with identical questions, points, streaks, and badges.',
    ],
    outcomes: [
      'Live app at sanyam-learn.vercel.app.',
    ],
    links: [
      { label: 'Open Live App', href: 'https://sanyam-learn.vercel.app/' },
      { label: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/kanakbaghel/' },
    ],
  },
  {
    id: 'invoice-chaser',
    index: '08',
    title: 'Invoice Chaser',
    subtitle: 'AI agent helping freelancers and small businesses recover unpaid invoices with risk scoring and cash-flow forecasting.',
    category: 'agents',
    categoryLabel: 'AI Agents & Apps',
    context: 'AWS Agents for Humans Hackathon',
    year: '2026',
    stack: ['Strands Agents SDK', 'Python', 'Flask', 'IBM Dataset'],
    span: 'standard',
    diagramType: 'invoice',
    summary:
      'An AI agent that helps freelancers and small businesses recover unpaid invoices. Built with the Strands Agents SDK, rule-based Python modules, and a Flask web app with a chat panel, using an IBM public dataset.',
    challenge:
      'Freelancers and small businesses lose working capital and time chasing overdue invoices manually without structured risk prioritization or cash-flow visibility.',
    approach: [
      'Works through an invoice ledger and scores payment risk across overdue accounts.',
      'Drafts reminders matched to urgency and suggests instalment plans.',
      'Forecasts cash flow and explains its reasoning inside a Flask web app with a chat panel.',
    ],
    links: [
      { label: 'View GitHub Repository', href: 'https://github.com/Kanakbaghel/invoice-chaser' },
    ],
  },
  {
    id: 'isotherm',
    index: '09',
    title: 'IsoTherm',
    subtitle: 'Interactive web-based heat-risk mapping system for heat vulnerability and outdoor worker safety.',
    category: 'agents',
    categoryLabel: 'AI Agents & Apps',
    context: 'FortyGuard Global AI Hackathon · Team of 3',
    year: '2026',
    stack: ['Heat Risk Score', 'Web Mapping', 'Climate Resilience'],
    span: 'standard',
    diagramType: 'isotherm',
    summary: 'An interactive heat-risk map of Houston that scores 9,900+ zones using FortyGuard temperature data and environmental factors.',
    challenge:
      'Temperature alone does not show how severe heat risk is, how long an area remains dangerously hot, what surrounding factors drive risk, or where nearby relief facilities are located.',
    approach: [
      'My role: heat vulnerability analysis (with Digvijay Singh Shekhawat) and the demo video; Siddhesh Kasat built the website.',
      'Heat Risk Score (0–100) broken into heat exposure, green cover, cooling water and shade deficits.',
      'Shows nearby water, cooling, shade and medical facilities with actions to reduce heat exposure.',
    ],
    outcomes: [
      'Scored 9,900+ zones in Houston, TX.',
      'Live app at iso-therm.vercel.app.',
    ],
    links: [
      { label: 'Open Live App', href: 'https://iso-therm.vercel.app/' },
      { label: 'View GitHub Repository', href: 'https://github.com/Digvijay010606/IsoTherm' },
    ],
  },
  {
    id: 'autopatch-pr-agent',
    index: '10',
    title: 'AutoPatch PR Agent',
    subtitle: 'Multi-agent system that finds code style issues, fixes them and opens a pull request.',
    category: 'agents',
    categoryLabel: 'AI Agents & Apps',
    context: 'Kaggle 5-Day AI Agents Intensive Capstone · Team Project',
    year: '2025',
    stack: ['Multi-Agent', 'MCP Tools', 'GitHub API'],
    span: 'standard',
    diagramType: 'autopatch',
    summary: 'AutoPatch scans a repository, runs linters, uses an LLM to rewrite the affected files and opens a pull request with the changes.',
    challenge: 'Formatting, unused imports and naming fixes are repetitive work for developers and open-source contributors.',
    approach: [
      'Agents handle analysis, fixing and publishing, coordinated by an orchestrator.',
      'MCP tools cover repository access, linting (Ruff, ESLint, Prettier), Git and GitHub.',
      'Contribution: added main.py to the team repository.',
    ],
    outcomes: [
      'End-to-end flow from repository URL to an automatically opened pull request.',
    ],
    links: [
      { label: 'View GitHub Repository', href: 'https://github.com/Srish-ty/AutoPatch-PR-Agent' },
    ],
  },
];

export const MORE_WORK: ProjectItem[] = [
  {
    id: 'hospital-management-dataset',
    index: '11',
    title: 'Hospital Management Dataset',
    subtitle: 'Multi-table relational healthcare dataset on Kaggle for SQL, analytics, and ML practice.',
    category: 'opensource',
    categoryLabel: 'Open Data & Code',
    context: 'Kaggle Dataset',
    year: 'Healthcare Analytics',
    stack: ['SQL', 'MySQL', 'CSV Schema Design'],
    span: 'standard',
    image: '/src/assets/images/work_hospital_dataset_1798523604378.webp',
    imageAlt: 'Layered frosted glass and brushed aluminum panels symbolizing relational healthcare tables',
    summary:
      'A multi-table synthetic dataset simulating hospital operations across patients, doctors, appointments, treatments, and billing records, published on Kaggle.',
    challenge:
      'Practicing multi-table SQL joins and healthcare analytics requires normalized relational tables rather than flat single-table CSVs.',
    approach: [
      'Structured relational tables covering patients, doctors, appointments, treatments, and billing.',
      'Published openly on Kaggle for SQL, EDA, and machine learning practice.',
    ],
    links: [
      { label: 'View on Kaggle', href: 'https://www.kaggle.com/datasets/kanakbaghel/hospital-management-dataset' },
    ],
  },
];

export const ADDITIONAL_WORK: AdditionalWorkItem[] = [
  {
    title: 'Conversational Agent',
    href: 'https://github.com/Kanakbaghel/Conversational_Agent',
  },
  {
    title: 'Emeritus Graded Projects',
    category: 'IIT Guwahati Coursework',
    note: 'Graded machine learning, EDA, and Power BI dashboard projects.',
    href: 'https://github.com/Kanakbaghel/Emeritus-Graded-Projects',
  },
  {
    title: 'Forage Quantium Simulation',
    category: 'Job Simulation',
    note: 'Work from the Quantium job simulation.',
    href: 'https://github.com/Kanakbaghel/Forage_Quantium',
  },
  {
    title: 'TechNest Internship Archive',
    category: 'Internship Repository',
    note: 'Project deliverables from the TechNest Data Science internship.',
    href: 'https://github.com/Kanakbaghel/TechNest-Internship',
  },
];

export const EXPERIENCE_AND_EDUCATION: ExperienceItem[] = [
  {
    index: '01',
    role: 'PG Certification — Data Science & Business Analytics with GenAI',
    organization: 'E&ICT Academy, IIT Guwahati (via Emeritus)',
    type: 'Education',
    period: 'Mar 2025 – Jan 2026',
    location: 'Online · Certificate ID: EICT/2526/081/24/004',
    summary:
      'Specialized in Introduction to Generative AI and Prompt Engineering for Data Science Use Cases. Graded projects covered ML models, exploratory analysis, and Power BI dashboards.',
    highlights: [
      'Programme dates: 27 March 2025 to 27 January 2026.',
    ],
    link: { label: 'Graded Projects Repo', href: 'https://github.com/Kanakbaghel/Emeritus-Graded-Projects' },
  },
  {
    index: '02',
    role: 'BBA — Financial Investment Analysis (FIA)',
    organization: 'Undergraduate Degree',
    type: 'Education',
    period: 'Oct 2022 – Sep 2025',
    location: 'India',
    summary:
      'Completed under NEP with First Division. Provides the business and finance foundation behind the analytics work.',
    highlights: [
      'Currently preparing for the MCA entrance.',
    ],
  },
  {
    index: '03',
    role: 'Multi-Track Contributor — GirlScript Summer of Code (GSSoC) 2026',
    organization: 'GirlScript Foundation',
    type: 'Honour & Open Source',
    period: 'May 2026',
    location: 'Remote',
    summary:
      'Selected as a multi-track contributor across the AI Agents, Open Source, and Contributor tracks—covering AI agent design, Git and GitHub workflows, modular codebases, and community collaboration.',
    highlights: [],
  },
  {
    index: '04',
    role: 'Data Science Intern',
    organization: 'TechNest',
    type: 'Internship',
    period: 'Jul – Nov 2025',
    location: 'Remote',
    summary:
      'Internship covering data pipelines, predictive modeling, ETL, Flask deployment, NLP, and forecasting.',
    highlights: [],
    link: { label: 'Internship Repo', href: 'https://github.com/Kanakbaghel/TechNest-Internship' },
  },
  {
    index: '05',
    role: 'Business Intelligence Intern',
    organization: 'Foresight BI & Analytics',
    type: 'Internship',
    period: 'Jul 2025',
    location: 'Remote',
    summary:
      'Power BI and Excel on distributor sales data for the Forggith case.',
    highlights: [],
    link: { label: 'Power BI Repo', href: 'https://github.com/Kanakbaghel/Foresight-PowerBI-Internship' },
  },
  {
    index: '06',
    role: 'Summer Intern',
    organization: 'upSkill Campus',
    type: 'Internship',
    period: 'May – Jun 2025',
    location: 'Remote',
    summary:
      'A Java command-line simulation of a multi-merchant service marketplace where merchants list services and customers browse and book.',
    highlights: [],
  },
  {
    index: '07',
    role: 'Volunteer — Unstoppable She',
    organization: 'Team Everest NGO',
    type: 'Volunteering',
    period: '21 Feb – 7 Mar 2025',
    location: 'India',
    summary:
      'Volunteered for the Unstoppable She event and received a thank-you certificate from the founder.',
    highlights: [],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'PG Certificate in Data Science & Business Analytics with GenAI',
    issuer: 'E&ICT Academy, IIT Guwahati (Emeritus)',
    date: '27 Jan 2026',
    credentialId: 'EICT/2526/081/24/004',
  },
  {
    title: 'Inside Computer Vision: How CNNs Help Machines See',
    label: 'Certificate of Participation',
    issuer: 'The IoT Academy (Uniconverge Technologies) & upSkill Campus',
    date: '16 Aug 2026',
    credentialId: 'TIA-LIVE-418287',
    href: '/assets/aistudio/Kanak_Baghel_4d3c1462.pdf',
  },
  {
    title: 'Quantium Data Analytics Job Simulation',
    issuer: 'Quantium · Forage',
    date: 'Aug 2026',
    href: 'https://www.theforage.com/completion-certificates/32A6DqtsbF7LbKdcq/NkaC7knWtjSbi6aYv_32A6DqtsbF7LbKdcq_tvMSTMWaGEDWE4d5w_1786429715935_completion_certificate.pdf',
  },
  {
    title: 'Prompt Engineering for Everyone (AI0117EN)',
    issuer: 'IBM · Cognitive Class',
    date: '18 Sep 2025',
    href: 'https://courses.cognitiveclass.ai/certificates/1d2736ec4fef4248979396dbb78069d5',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia · Forage',
    date: 'Jul 2025',
    href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_tvMSTMWaGEDWE4d5w_1751994968026_completion_certificate.pdf',
  },
  {
    title: 'SQL and Relational Databases 101',
    issuer: 'IBM · Skills Network',
    date: 'Jun 2025',
    href: 'https://courses.emeritus.skillsnetwork.site/certificates/3893a5b746504f70b4baea476e6154db',
  },
  {
    title: 'Python 101 for Data Science',
    issuer: 'IBM · Skills Network',
    href: 'https://courses.emeritus.skillsnetwork.site/certificates/3db5697b3f324bea8726c3ea3cefabdb',
  },
  {
    title: 'Data Analyst Certification',
    issuer: 'OneRoadmap',
    href: 'https://www.oneroadmap.io/skills/da/certificate/CERT-DBA233DF',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'medium-supply-chain',
    index: '01',
    title: 'Solving Real-World Supply Chain Problems with Python: My TechNest Optimization Project',
    publication: 'Medium',
    topic: 'Operations Research & Optimization',
    summary:
      'A walkthrough of building a supply chain optimization model using Python libraries such as PuLP and SciPy as part of the TechNest Data Science internship.',
    keyTakeaways: [
      'Formulating supply, demand, and cost constraints for linear optimization.',
      'Solving the model in Python with PuLP and SciPy.',
    ],
    tools: ['Python', 'PuLP', 'SciPy', 'Optimization'],
    href: 'https://medium.com/@baghelkanak52/solving-real-world-supply-chain-problems-with-python-my-technest-optimization-project-5fd5d081f997',
  },
  {
    id: 'medium-ecommerce-shipping',
    index: '02',
    title: 'Building an End-to-End Data Science Project: Analyzing E-Commerce Shipping Data',
    publication: 'Medium',
    topic: 'Exploratory Analysis & Predictive Modeling',
    summary:
      'Documentation walking through data loading, exploratory analysis, feature engineering, predictive modeling, and visualization on e-commerce shipping data.',
    keyTakeaways: [
      'Organizing data loading, EDA, feature engineering, modeling, and visualization in Jupyter Notebook.',
    ],
    tools: ['Python', 'Jupyter', 'EDA', 'Machine Learning'],
    href: 'https://medium.com/@baghelkanak52/building-an-end-to-end-data-science-project-analyzing-e-commerce-shipping-data-fd940b04ecd2',
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    index: '01',
    title: 'Programming & Analytics',
    description: 'Clean data preparation, relational querying, and BI reporting.',
    items: [
      'Python, Pandas & NumPy',
      'SQL, MySQL & Relational Schemas',
      'Power BI, DAX & Tableau',
      'Excel & Exploratory Data Analysis',
      'Java',
    ],
  },
  {
    index: '02',
    title: 'ML, GenAI & App Building',
    description: 'Models, generative AI, and agent workflows.',
    items: [
      'scikit-learn, Random Forest & XGBoost',
      'NLP & Generative AI',
      'AI Agents & Strands Agents SDK',
      'Prompt Engineering',
      'Flask, Git, GitHub & Jupyter',
    ],
  },
  {
    index: '03',
    title: 'Domain & Leadership',
    description: 'Business context, finance foundations, and collaboration.',
    items: [
      'Financial Investment Analysis',
      'Business Analytics',
      'Team Leadership & Coordination',
      'App Development',
    ],
  },
];
