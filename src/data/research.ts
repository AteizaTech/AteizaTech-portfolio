import type { ResearchArticle, SecurityLabEnvironment } from '@/types/portfolio';

export const researchArticles: ResearchArticle[] = [
  {
    slug: 'evaluating-imbalanced-security-datasets',
    title: 'Why Accuracy Misleads on Security Anomaly Datasets',
    category: 'AI Engineering',
    publicationDate: 'Editable Lab Note',
    status: 'Lab Note',
    summary:
      'Notes on why accuracy alone fails when normal traffic vastly outnumbers anomalies, and why precision, recall, and false-positive cost matter more.',
    content: [
      'When exploring machine learning for intrusion or anomaly detection, one of the first lessons is that class imbalance heavily distorts naive accuracy metrics. If 99% of recorded events are benign, a trivial classifier predicting "benign" every time achieves 99% accuracy while missing every actual threat.',
      'Instead of relying on headline accuracy, beginner experiments should inspect confusion matrices, precision-recall trade-offs, and the operational cost of false positives—because overwhelming an analyst with false alarms degrades trust in automated tooling.',
      'This technical note serves as an expandable template for documenting reproducible Scikit-learn confusion matrix comparisons as experiments progress.',
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Model Evaluation'],
    relatedProjectSlug: 'ai-anomaly-detection-experiment',
    references: [
      'Editable reference slot: Add verified papers, textbook chapters, or dataset documentation URLs here.',
    ],
  },
  {
    slug: 'observing-tcp-dns-in-isolated-lab',
    title: 'Observing TCP Handshakes & DNS Flows in a Local Lab',
    category: 'Cybersecurity',
    publicationDate: 'Editable Lab Note',
    status: 'Lab Note',
    summary:
      'Structured methodology for capturing baseline network packets inside a self-owned virtual subnet using Wireshark display filters.',
    content: [
      'Before attempting to spot anomalous traffic, a practitioner needs a clear picture of what normal traffic looks like. Setting up an isolated two-VM virtual network provides a safe environment to observe ARP resolution, DNS queries, and TCP three-way handshakes.',
      'By combining Wireshark display filters (such as dns, tcp.flags.syn == 1, and tls.handshake) with controlled requests between self-hosted VMs, it becomes straightforward to separate expected background chatter from deliberate port discovery.',
      'All captures and scans in this note are restricted strictly to isolated, self-owned virtual machines.',
    ],
    technologies: ['Wireshark', 'Nmap', 'Ubuntu', 'Kali Linux', 'TCP/IP'],
    relatedProjectSlug: 'wireshark-network-traffic-lab',
    references: [
      'Editable reference slot: Add RFC specifications or Wireshark documentation references here.',
    ],
  },
  {
    slug: 'input-validation-boundaries-for-ai-apps',
    title: 'Defensive Input Validation for Modern Web & AI Endpoints',
    category: 'Cybersecurity',
    publicationDate: 'Editable Lab Note',
    status: 'Drafting',
    summary:
      'Examining how strict server-side schema validation, payload bounds, and rate limiting protect web and AI API endpoints from abuse.',
    content: [
      'Client-side form validation improves usability, but it provides zero security boundary on its own because any attacker can send arbitrary JSON directly to an API route.',
      'Enforcing shared Zod schemas on the server guarantees type safety, bounded string lengths, and clean rejection of unexpected fields before downstream logic—whether an email service or an AI model endpoint—ever receives the payload.',
    ],
    technologies: ['TypeScript', 'Zod', 'Application Security', 'Next.js'],
    relatedProjectSlug: 'ateizatech-secure-portfolio-architecture',
    references: [
      'Editable reference slot: Add OWASP Input Validation Cheat Sheet reference here.',
    ],
  },
];

export const securityLabs: SecurityLabEnvironment[] = [
  {
    id: 'home-virtual-subnet',
    name: 'Isolated Two-Node Analysis Lab',
    operatingSystem: 'Ubuntu Server VM & Kali Linux Analysis VM',
    topology: 'Host-only virtual network (isolated from external/public networks)',
    tools: ['Wireshark', 'Nmap', 'Ubuntu UFW', 'Bash'],
    objectives: [
      'Observe normal DNS, HTTP, HTTPS, and TCP handshake traffic.',
      'Practice authorized port discovery and service verification against self-owned VMs.',
      'Verify firewall rule behavior before and after host configuration changes.',
    ],
    methodology:
      'Confirm target IP belongs strictly to the isolated lab subnet -> capture baseline traffic -> run controlled scan -> review packet trace and host logs -> document remediation.',
    observations: [
      'Cleanly separates lab testing from external networks to guarantee zero unauthorized scanning.',
      'Reinforces how firewall rules appear at both the packet-capture level and host socket level.',
    ],
    authorizationNote: 'All tests are conducted strictly on self-owned local virtual machines in an isolated subnet.',
  },
];
