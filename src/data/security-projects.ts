import type { Project } from '@/types/portfolio';

export const securityProjects: Project[] = [
  {
    slug: 'wireshark-network-traffic-lab',
    title: 'Network Traffic Analysis with Wireshark',
    category: 'Cybersecurity',
    status: 'In Progress',
    summary:
      'Hands-on laboratory analyzing TCP/IP handshakes, DNS queries, and HTTP/TLS flows inside an isolated virtual network using Wireshark.',
    overview:
      'An active home-lab study focused on observing how everyday network protocols behave on the wire and how defensive analysts recognize baseline traffic versus unexpected scanning.',
    problemStatement:
      'Understanding network security requires inspecting real packet headers, flags, and DNS/TLS exchanges rather than relying solely on textbook diagrams.',
    objectives: [
      'Capture and filter isolated lab traffic using Wireshark display filters.',
      'Inspect TCP three-way handshakes, RST flags, and DNS resolution sequences.',
      'Document baseline traffic observations cleanly without inventing telemetry.',
    ],
    architecture:
      'Isolated host-only virtual subnet (Ubuntu target VM + Kali Linux monitoring VM) with packet capture on the virtual bridge.',
    methodology:
      'Perform captures strictly on self-owned virtual machines, apply targeted protocol filters, and record observations step by step.',
    implementation:
      'Currently building repeatable Wireshark filter notes covering TCP, DNS, and local SSH sessions.',
    findings: [
      'Ongoing study — initial notes document DNS lookup timing and TCP flag transitions during local tests.',
      'No external targets or fabricated detection metrics are included.',
    ],
    results: 'In progress — expanding annotated packet observation checklists.',
    limitations: [
      'Scoped strictly to small self-hosted virtual lab captures rather than enterprise traffic.',
    ],
    lessonsLearned: [
      'Clear display filters (e.g. dns, tcp.flags.syn==1) dramatically speed up manual packet triage.',
      'Observing normal baseline chatter first makes unusual port probes immediately obvious.',
    ],
    futureImprovements: [
      'Automate basic PCAP summary extraction using Python.',
      'Correlate packet captures with host firewall logs.',
    ],
    technologies: ['Wireshark', 'Kali Linux', 'Ubuntu', 'TCP/IP', 'DNS'],
    image: '/images/project-cyber-lab.jpg',
    imageAlt: 'Isometric visualization of a controlled network perimeter and packet analysis laboratory',
    timeframe: 'In Progress',
    datasetOrEnvironment: 'Isolated Virtual Lab (Ubuntu & Kali Linux, self-owned)',
  },
  {
    slug: 'network-discovery-and-analysis',
    title: 'Network Discovery and Analysis',
    category: 'Cybersecurity',
    status: 'In Progress',
    summary:
      'Authorized virtual-lab mapping of local subnets, open ports, and active service banners using Nmap and Linux socket inspection tools.',
    overview:
      'A foundational defensive exercise studying how network discovery tools enumerate live hosts and open ports so administrators can verify exposed attack surface.',
    problemStatement:
      'Unintended open ports and forgotten lab services increase host exposure when network visibility is incomplete.',
    objectives: [
      'Map live hosts and listening TCP/UDP services strictly inside an isolated self-owned subnet.',
      'Compare external Nmap port views against local host socket tables (ss / netstat).',
      'Document verified service remediation steps.',
    ],
    architecture:
      'Host-only virtual network with a Kali Linux analysis node querying self-owned Ubuntu target VMs.',
    methodology:
      'Confirm target IP scope inside the isolated subnet before every scan, run structured discovery flags, and cross-check findings locally.',
    implementation:
      'Active study comparing SYN/connect scans and service version checks against local Ubuntu firewall rules.',
    findings: [
      'Preliminary lab runs confirm ufw filtering cleanly drops unpermitted service probes on test VMs.',
    ],
    results: 'In progress — documenting repeatable subnet verification checklists.',
    limitations: [
      'Tested exclusively inside disposable home-lab VMs; results apply only to authorized test hosts.',
    ],
    lessonsLearned: [
      'Always reconcile external scan output with local `ss -tulnp` host checks to spot bound interfaces.',
    ],
    futureImprovements: [
      'Export scan XML outputs into a Python diff script to catch newly opened lab ports.',
    ],
    technologies: ['Nmap', 'Kali Linux', 'Ubuntu', 'TCP/IP', 'UFW'],
    image: '/images/hero-cyber-mesh.jpg',
    imageAlt: 'Connected geometric network nodes illustrating subnet discovery and port visibility',
    timeframe: 'In Progress',
    datasetOrEnvironment: 'Self-owned host-only virtual lab subnet',
  },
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
    lessonsLearned: [
      'Enforcing shared validation schemas at the API boundary prevents client-bypass issues.',
      'Checking browser hydration alongside build checks catches subtle runtime defects early.',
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
    slug: 'linux-security-auditing-checklist',
    title: 'Linux Security Assessment',
    category: 'Cybersecurity',
    status: 'Upcoming',
    summary:
      'Planned defensive Ubuntu Linux assessment toolkit to inspect file permissions, listening sockets, SSH posture, and firewall baselines on local VMs.',
    overview:
      'An upcoming cybersecurity project aimed at systematically assessing Linux host configuration hygiene in read-only audit mode inside disposable virtual machines.',
    problemStatement:
      'Default Linux configurations can leave unnecessary daemons listening or weak SSH options enabled unless hosts are audited methodically.',
    objectives: [
      'Audit listening TCP/UDP ports, sudoers settings, and SSH daemon options in read-only mode.',
      'Verify UFW firewall rules and critical configuration file permissions.',
      'Produce structured remediation notes for local lab hosts.',
    ],
    architecture: 'Modular Bash/Python read-only inspection script -> structured posture checklist report.',
    methodology: 'Test solely against disposable local Ubuntu virtual machines and verify every check manually.',
    implementation: 'Planned project queued in the Cybersecurity learning track.',
    findings: ['Upcoming assessment — observations will be documented once tested on local VMs.'],
    results: 'Upcoming project — awaiting initial implementation and testing.',
    limitations: ['Not yet built; scoped strictly for educational host auditing in controlled VMs.'],
    lessonsLearned: [
      'Planned focus: separating read-only auditing from state-modifying hardening scripts.',
    ],
    futureImprovements: ['Add automated diffing between baseline and post-hardening snapshots.'],
    technologies: ['Ubuntu', 'Bash', 'Python', 'Linux Security', 'SSH'],
    image: '/images/project-cyber-lab.jpg',
    imageAlt: 'Layered dark hardware architecture representing Linux host security assessment',
    timeframe: 'Upcoming',
    datasetOrEnvironment: 'Local Ubuntu Linux Virtual Machine (planned)',
  },
  {
    slug: 'web-application-security-testing',
    title: 'Web Application Security Testing',
    category: 'Cybersecurity',
    status: 'Upcoming',
    summary:
      'Planned structured study of OWASP Top 10 web vulnerabilities—input validation, authentication logic, and HTTP headers—inside local deliberately vulnerable lab apps.',
    overview:
      'An upcoming practical lab exploring how common web flaws arise in code and how developers remediate them using parameterized queries, validation, and secure headers.',
    problemStatement:
      'Understanding web application defense requires testing how injection, broken access control, and CSRF manifest inside safe, deliberately vulnerable local targets.',
    objectives: [
      'Set up an isolated local practice target (e.g. OWASP Juice Shop / DVWA) with zero external exposure.',
      'Examine HTTP request/response tampering, input validation gaps, and missing security headers.',
      'Document root-cause code fixes alongside each observation.',
    ],
    architecture: 'Local containerized vulnerable target -> browser proxy / inspection -> documented remediation notes.',
    methodology: 'Practice exclusively against self-hosted local intentionally vulnerable applications.',
    implementation: 'Queued as an upcoming Cybersecurity learning milestone.',
    findings: ['Upcoming lab — detailed notes will be recorded after controlled local exercises.'],
    results: 'Upcoming project — pending completion of foundational HTTP & Linux labs.',
    limitations: ['Planned educational study; not yet started.'],
    lessonsLearned: ['Planned focus: pairing every vulnerability test with its exact defensive code fix.'],
    futureImprovements: ['Write automated regression checks for common header and validation rules.'],
    technologies: ['OWASP Top 10', 'HTTP/TLS', 'AppSec', 'Ubuntu', 'Burp Suite (Learning)'],
    image: '/images/project-uiux-system.jpg',
    imageAlt: 'Structured web application layers illustrating OWASP Top 10 defensive testing study',
    timeframe: 'Upcoming',
    datasetOrEnvironment: 'Local isolated practice container (planned)',
  },
  {
    slug: 'python-security-automation',
    title: 'Python Security Automation',
    category: 'Cybersecurity',
    status: 'Upcoming',
    summary:
      'Planned lightweight Python scripts for automating repetitive defensive tasks such as log parsing, hash verification, and local configuration checks.',
    overview:
      'An upcoming project combining Python programming skills with cybersecurity workflows to eliminate error-prone manual checks in local labs.',
    problemStatement:
      'Manual inspection of hashes, file integrity lists, and repetitive configuration checks does not scale cleanly even inside small practice environments.',
    objectives: [
      'Write clean, type-safe Python CLI utilities using standard library modules (hashlib, pathlib, json).',
      'Automate local lab artifact SHA-256 verification and structured JSON reporting.',
      'Handle malformed inputs and file-permission errors safely.',
    ],
    architecture: 'Python CLI entrypoint -> modular validators & parsers -> terminal & JSON summary report.',
    methodology: 'Test scripts against controlled local sample directories with unit tests for edge cases.',
    implementation: 'Scoped and queued as an upcoming Python + Security build.',
    findings: ['Upcoming project — script benchmarks and edge-case notes pending implementation.'],
    results: 'Upcoming project — scheduled after current Python & Linux foundation study.',
    limitations: ['Not yet built; scoped for local defensive automation practice.'],
    lessonsLearned: ['Planned focus: defensive error handling and avoiding unsafe shell interpolation.'],
    futureImprovements: ['Publish well-documented CLI scripts and unit tests to GitHub.'],
    technologies: ['Python', 'Automation', 'CLI', 'Bash', 'Git'],
    image: '/images/project-ai-pipeline.jpg',
    imageAlt: 'Modular automation nodes illustrating Python security scripting workflows',
    timeframe: 'Upcoming',
    datasetOrEnvironment: 'Local Python 3 environment (planned)',
  },
  {
    slug: 'security-log-analysis',
    title: 'Security Log Analysis',
    category: 'Cybersecurity',
    status: 'Upcoming',
    summary:
      'Planned defensive log triage project inspecting simulated Linux auth logs, web access logs, and repeated authentication failure patterns.',
    overview:
      'An upcoming study connecting Linux administration, Python parsing, and anomaly detection concepts to turn noisy plain-text logs into clear investigation summaries.',
    problemStatement:
      'Authentication failures, malformed requests, and service errors are buried across thousands of routine log lines without structured filtering.',
    objectives: [
      'Parse simulated SSH auth.log and HTTP access log samples cleanly with Python.',
      'Group repeated failed login attempts, unusual user agents, and status spikes.',
      'Document false-positive caveats and analyst verification steps.',
    ],
    architecture: 'Sample log ingestion -> regex/structured parser -> summary counters & anomaly review report.',
    methodology: 'Use open sample log datasets and self-generated VM logs inside an isolated workspace.',
    implementation: 'Queued as a bridge project linking Cybersecurity and AI Engineering anomaly studies.',
    findings: ['Upcoming project — findings and parsing heuristics will be documented once built.'],
    results: 'Upcoming project — planned collaboration between Python and Linux security study.',
    limitations: ['Planned educational study; relies on sample logs rather than live production telemetry.'],
    lessonsLearned: ['Planned focus: handling inconsistent timestamp formats and log rotation cleanly.'],
    futureImprovements: ['Feed extracted log features into the Network & Log Anomaly Detection study.'],
    technologies: ['Python', 'Linux Logs', 'Pandas', 'Defensive Triage', 'Ubuntu'],
    image: '/images/project-cyber-lab.jpg',
    imageAlt: 'Structured defensive log inspection workspace visualization',
    timeframe: 'Upcoming',
    datasetOrEnvironment: 'Sample Linux & HTTP log files (planned)',
  },
];
