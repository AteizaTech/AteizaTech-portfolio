import type { LearningArea, ToolkitCategory } from '@/types/portfolio';

export const aiLearningAreas: LearningArea[] = [
  { name: 'Python Programming', status: 'Practicing', notes: 'Core syntax, scripting, and clean data workflows.' },
  { name: 'Mathematics & Statistics for AI', status: 'Currently Learning', notes: 'Linear algebra, probability, and evaluation metrics.' },
  { name: 'Data Analysis & Preprocessing', status: 'Currently Learning', notes: 'Cleaning tabular datasets, handling missing values and class balance.' },
  { name: 'Machine Learning Fundamentals', status: 'Currently Learning', notes: 'Supervised classification, regression, and cross-validation.' },
  { name: 'Deep Learning & Neural Networks', status: 'Exploring', notes: 'Forward/backpropagation concepts and foundational architectures.' },
  { name: 'Natural Language Processing (NLP)', status: 'Exploring', notes: 'Tokenization, text classification, and retrieval fundamentals.' },
  { name: 'Generative AI & LLM Applications', status: 'Exploring', notes: 'Prompt grounding, structured outputs, and safety guardrails.' },
  { name: 'Model Evaluation', status: 'Currently Learning', notes: 'Precision, recall, F1, confusion matrices, and failure analysis.' },
];

export const securityLearningAreas: LearningArea[] = [
  { name: 'Linux & Ubuntu Security Fundamentals', status: 'Practicing', notes: 'Permissions, users/groups, systemd services, and host hygiene.' },
  { name: 'Networking (TCP/IP, DNS, HTTP/HTTPS)', status: 'Currently Learning', notes: 'Protocol mechanics, ports, handshakes, and encrypted transport.' },
  { name: 'Network Traffic Analysis', status: 'Currently Learning', notes: 'Inspecting packet captures and filtering anomalies in Wireshark.' },
  { name: 'Vulnerability Assessment & Scanning', status: 'Currently Learning', notes: 'Responsible port and service auditing in isolated lab subnets.' },
  { name: 'Web Application Security', status: 'Currently Learning', notes: 'OWASP vulnerability classes, input validation, and auth boundaries.' },
  { name: 'Ethical Hacking Fundamentals', status: 'Exploring', notes: 'Understanding attacker methodology ethically to improve defense.' },
  { name: 'Security Monitoring & Threat Detection', status: 'Exploring', notes: 'Log correlation, anomaly baselines, and alert triage.' },
  { name: 'Digital Forensics & Defensive Security', status: 'Exploring', notes: 'Evidence preservation concepts and layered defensive controls.' },
];

export const toolkitCategories: ToolkitCategory[] = [
  {
    id: 'ai-programming',
    discipline: 'AI Engineering',
    title: 'Programming & Notebooks',
    description: 'Core environment for writing Python experiments and documenting analysis.',
    items: [
      { name: 'Python', status: 'Practicing', context: 'Primary language for AI & automation exercises' },
      { name: 'Jupyter Notebook', status: 'Currently Learning', context: 'Interactive EDA and experiment notes' },
    ],
  },
  {
    id: 'ai-data-ml',
    discipline: 'AI Engineering',
    title: 'Data & Machine Learning',
    description: 'Libraries actively studied for data manipulation and baseline models.',
    items: [
      { name: 'NumPy', status: 'Currently Learning', context: 'Array operations and numerical foundations' },
      { name: 'Pandas', status: 'Currently Learning', context: 'Tabular data cleaning and feature prep' },
      { name: 'Scikit-learn', status: 'Currently Learning', context: 'Classical ML pipelines and evaluation' },
    ],
  },
  {
    id: 'ai-dl-llm',
    discipline: 'AI Engineering',
    title: 'Deep Learning & AI Ecosystem',
    description: 'Frameworks and model hubs currently under exploration.',
    items: [
      { name: 'PyTorch', status: 'Exploring', context: 'Tensor workflows and neural network basics' },
      { name: 'TensorFlow', status: 'Exploring', context: 'Model architecture study' },
      { name: 'Hugging Face', status: 'Exploring', context: 'Pretrained NLP models and tokenizers' },
    ],
  },
  {
    id: 'sec-os-net',
    discipline: 'Cybersecurity',
    title: 'Operating Systems & Network Analysis',
    description: 'Environments and traffic tools practiced inside controlled home labs.',
    items: [
      { name: 'Ubuntu Linux', status: 'Practicing', context: 'Daily engineering and server lab OS' },
      { name: 'Kali Linux', status: 'Currently Learning', context: 'Isolated security laboratory environment' },
      { name: 'Wireshark', status: 'Currently Learning', context: 'Packet capture and protocol inspection' },
      { name: 'Nmap', status: 'Currently Learning', context: 'Authorized lab network discovery' },
    ],
  },
  {
    id: 'sec-web-auto',
    discipline: 'Cybersecurity',
    title: 'Web Testing, Scripting & Tooling',
    description: 'Tools for inspecting HTTP requests, automating checks, and managing code.',
    items: [
      { name: 'Burp Suite', status: 'Exploring', context: 'HTTP request/response inspection labs' },
      { name: 'Bash', status: 'Currently Learning', context: 'Linux shell scripting and audit checks' },
      { name: 'Python', status: 'Practicing', context: 'Security automation and log parsing' },
      { name: 'Git & GitHub', status: 'Used in Projects', context: 'Version control and project documentation' },
    ],
  },
];
