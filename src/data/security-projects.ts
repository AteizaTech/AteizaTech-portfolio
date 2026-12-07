import type { Project } from '@/types/portfolio';

export const securityProjects: Project[] = [
  {
    slug: 'ateizatech-secure-portfolio-architecture',
    title: 'AteizaTech Secure Portfolio Architecture',
    category: 'Cybersecurity',
    status: 'Completed',
    summary:
      'Portfolio web platform built with strict input validation, server-side Zod sanitization, honeypot & IP rate-limiting controls, and zero client-exposed secrets.',
    overview:
      'The AteizaTech portfolio itself serves as a practical exercise in secure-by-default application engineering: enforcing schema boundaries on untrusted form input, preventing secret leakage, and keeping dependencies minimal.',
    problemStatement:
      'Web applications frequently leak environment secrets, skip server-side input validation, or rely on fragile client-only checks that attackers can bypass trivially.',
    objectives: [
      'Share strict Zod validation schemas across client UI and server-side API route handlers.',
      'Implement honeypot filtering and in-memory per-IP rate limiting on the contact endpoint.',
      'Keep all external delivery credentials strictly server-side via environment variables.',
    ],
    architecture:
      'Next.js App Router frontend -> Zod-validated API Route Handler (/api/contact) -> rate limiter & honeypot guard -> optional server-side Resend dispatch.',
    methodology:
      'Applied defensive coding checklists across TypeScript strict mode, ESLint rules, safe external link attributes (noopener noreferrer), and honest error responses.',
    implementation:
      'Built in Next.js App Router with TypeScript, Tailwind CSS, React Hook Form, and Zod; verified with production compilation, ESLint, and endpoint validation tests.',
    findings: [
      'Validated that malformed payloads and honeypot-filled submissions are rejected cleanly with HTTP 400.',
      'Verified rate limiting returns HTTP 429 after exceeding the request threshold.',
    ],
    results: 'Completed initial build with verified TypeScript, ESLint, production build, and API validation checks.',
    limitations: [
      'In-memory rate limiting resets on container restart; production scaling would use a distributed store.',
      'Email dispatch remains intentionally disabled until verified SMTP/Resend credentials are supplied.',
    ],
    futureImprovements: [
      'Add automated Playwright end-to-end security header and form regression tests.',
      'Configure Content Security Policy headers tailored for production deployment.',
    ],
    technologies: ['Next.js', 'TypeScript', 'Zod', 'Application Security', 'Ubuntu Linux'],
    image: '/images/hero-cyber-mesh.jpg',
    imageAlt: 'Geometric network mesh representing secure-by-default application architecture',
    githubUrl: 'https://github.com/AteizaTech/AteizaTech-portfolio',
    timeframe: 'Completed',
    datasetOrEnvironment: 'Ubuntu Linux · Node.js 22 · Next.js App Router',
  },
  {
    slug: 'wireshark-network-traffic-lab',
    title: 'Controlled Network Traffic Inspection Lab',
    category: 'Cybersecurity',
    status: 'In Progress',
    summary:
      'Hands-on laboratory analyzing TCP/IP handshakes, DNS queries, and HTTP/HTTPS flows inside an isolated virtual network using Wireshark and Nmap.',
    overview:
      'A controlled home-lab study focused on understanding how everyday network protocols behave on the wire and how defensive analysts spot unexpected scanning or misconfigurations.',
    problemStatement:
      'Understanding network security requires observing actual packet headers, TLS negotiation steps, and port states rather than memorizing protocol diagrams.',
    objectives: [
      'Capture and filter local lab traffic using Wireshark display filters.',
      'Map open ports and service banners responsibly against self-owned local virtual machines using Nmap.',
      'Document normal baseline traffic patterns versus anomalous scan signatures.',
    ],
    architecture:
      'Isolated local virtual subnet (Ubuntu target VM + Kali Linux analysis VM) with host-only networking.',
    methodology:
      'Perform authorized captures strictly on self-hosted VMs, verify scope before each scan, and record packet-level observations in structured lab notes.',
    implementation:
      'Currently building repeatable capture filter cheat sheets and documenting baseline TCP/DNS observations.',
    findings: [
      'Ongoing study — initial notes cover DNS resolution timing and TCP three-way handshake state transitions.',
      'No fabricated vulnerability metrics or external targets are included.',
    ],
    results: 'In progress — expanding packet analysis notes and remediation checklists.',
    limitations: [
      'Scoped strictly to small self-hosted virtual lab traffic rather than enterprise packet captures.',
    ],
    futureImprovements: [
      'Automate basic PCAP summary extraction using Python.',
      'Pair packet inspection with host-level firewall log correlation.',
    ],
    technologies: ['Kali Linux', 'Ubuntu', 'Wireshark', 'Nmap', 'TCP/IP', 'DNS'],
    image: '/images/project-cyber-lab.jpg',
    imageAlt: 'Isometric visualization of a controlled network perimeter and packet analysis laboratory',
    timeframe: 'In Progress',
    datasetOrEnvironment: 'Isolated Virtual Lab (Ubuntu & Kali Linux, self-owned)',
  },
  {
    slug: 'linux-security-auditing-checklist',
    title: 'Ubuntu Linux Hardening & Auditing Scripts',
    category: 'Cybersecurity',
    status: 'Upcoming',
    summary:
      'Planned Bash and Python defensive auditing toolkit to inspect file permissions, active listening sockets, SSH configuration, and firewall baselines on local Ubuntu VMs.',
    overview:
      'An upcoming cybersecurity engineering project aimed at automating basic Linux host hygiene checks safely in read-only audit mode.',
    problemStatement:
      'Default Linux installations often leave unnecessary services listening or permissive configuration defaults if administrators do not verify host posture systematically.',
    objectives: [
      'Inspect listening TCP/UDP ports, sudoers privileges, and SSH daemon settings in read-only mode.',
      'Generate clear, human-readable remediation recommendations for local lab VMs.',
      'Follow least-privilege principles without making destructive system modifications.',
    ],
    architecture: 'Modular Bash/Python read-only inspection script -> structured terminal/JSON posture report.',
    methodology: 'Test solely against disposable local Ubuntu virtual machines and verify every check manually.',
    implementation: 'Planned project queued in the Cybersecurity learning track.',
    findings: ['Upcoming project — observations will be documented once tested on local VMs.'],
    results: 'Upcoming project — awaiting initial implementation and testing.',
    limitations: ['Not yet built; scoped for educational host auditing in controlled VMs.'],
    futureImprovements: ['Add automated diffing between baseline and post-hardening snapshots.'],
    technologies: ['Ubuntu', 'Bash', 'Python', 'Linux Security', 'Git'],
    image: '/images/project-cyber-lab.jpg',
    imageAlt: 'Layered dark hardware architecture representing Linux host security auditing',
    timeframe: 'Upcoming',
    datasetOrEnvironment: 'Local Ubuntu Linux Virtual Machine (planned)',
  },
];
