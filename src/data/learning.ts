import type { LearningMilestone } from '@/types/portfolio';

export const learningMilestones: LearningMilestone[] = [
  {
    id: 'linux-git-foundations',
    stage: 'Milestone 01',
    timeframe: 'Completed Foundation',
    discipline: 'Cybersecurity',
    kind: 'Completed Milestone',
    title: 'Ubuntu Linux Environment & Git Workflow Setup',
    summary:
      'Established an Ubuntu Linux workspace, terminal fluency, and structured Git/GitHub version control habits for technical projects.',
    details: [
      'Configured Ubuntu Linux daily workflows and package management.',
      'Practiced clean repository commits, branching, and README documentation.',
    ],
  },
  {
    id: 'ateizatech-platform-launch',
    stage: 'Milestone 02',
    timeframe: 'Completed Build',
    discipline: 'Cybersecurity',
    kind: 'Completed Milestone',
    title: 'AteizaTech Portfolio & Secure Form Architecture',
    summary:
      'Built the AteizaTech Next.js portfolio with TypeScript strict mode, server-side Zod validation, honeypot protection, and dual-theme accessibility.',
    details: [
      'Implemented shared client/server Zod schemas and rate-limited API handling.',
      'Structured dedicated routes for AI Engineering, Cybersecurity, Projects, and Research.',
    ],
  },
  {
    id: 'cyber-lab-practice',
    stage: 'Milestone 03',
    timeframe: 'Ongoing Study',
    discipline: 'Cybersecurity',
    kind: 'Ongoing Activity',
    title: 'Networking, Wireshark & Linux Security Labs',
    summary:
      'Practicing TCP/IP packet inspection, authorized Nmap enumeration in local virtual labs, and OWASP web security fundamentals.',
    details: [
      'Building repeatable packet-capture and firewall verification notes.',
      'Studying Linux file permissions, service hardening, and defensive monitoring.',
    ],
  },
  {
    id: 'ai-ml-study',
    stage: 'Milestone 04',
    timeframe: 'Ongoing Study',
    discipline: 'AI Engineering',
    kind: 'Ongoing Activity',
    title: 'Python Data Stack & Machine Learning Foundations',
    summary:
      'Developing fluency in Python, NumPy, Pandas, and Scikit-learn classification workflows alongside model evaluation metrics.',
    details: [
      'Working through log anomaly detection experiments in Jupyter Notebook.',
      'Studying precision, recall, and dataset bias before advancing to deep learning.',
    ],
  },
  {
    id: 'llm-security-objective',
    stage: 'Milestone 05',
    timeframe: 'Future Objective',
    discipline: 'AI Engineering',
    kind: 'Future Objective',
    title: 'Applied NLP, PyTorch & Secure AI Systems',
    summary:
      'Progress into PyTorch deep learning foundations, grounded LLM applications, and AI-assisted security log triage.',
    details: [
      'Complete supervised classification and document analysis projects cleanly.',
      'Verify and list earned certifications or formal coursework only upon completion.',
    ],
  },
];
