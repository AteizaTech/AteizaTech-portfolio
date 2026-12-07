import type { Project } from '@/types/portfolio';

export const aiProjects: Project[] = [
  {
    slug: 'ai-anomaly-detection-experiment',
    title: 'Network & Log Anomaly Detection Study',
    category: 'AI Engineering',
    status: 'In Progress',
    summary:
      'Learning experiment applying Python data processing and baseline Scikit-learn classification to distinguish routine system logs from anomalous events.',
    overview:
      'An ongoing exploratory study bridging AI Engineering and Cybersecurity by examining how tabular feature extraction and supervised/unsupervised classifiers behave on structured system event records.',
    problemStatement:
      'High-volume security and server logs make manual triage slow, yet naive automated classifiers frequently suffer from high false-positive rates when datasets are imbalanced.',
    objectives: [
      'Practice structured log parsing and feature normalization using Python, NumPy, and Pandas.',
      'Compare simple baseline decision boundaries against rule-based heuristics.',
      'Document precision, recall, and false-positive limitations honestly without fabricating benchmarks.',
    ],
    architecture:
      'Python preprocessing pipeline -> feature matrix generation (Pandas/NumPy) -> baseline Scikit-learn model evaluation inside Jupyter Notebook.',
    methodology:
      'Clean synthetic and public sample log slices, split train/validation sets strictly to prevent leakage, and inspect misclassified entries manually.',
    implementation:
      'Currently structuring reproducible Jupyter Notebook templates and data validation checks before running full evaluation sweeps.',
    findings: [
      'Preliminary exploration shows feature scaling and class imbalance handling strongly influence baseline recall.',
      'Detailed metrics will be added only after reproducible notebook runs are completed.',
    ],
    results: 'Experiment in progress — evaluation metrics pending completion of reproducible baseline runs.',
    limitations: [
      'Currently scoped to small controlled sample data rather than live production telemetry.',
      'Requires human-in-the-loop review before any alert threshold can be trusted.',
    ],
    futureImprovements: [
      'Publish annotated Jupyter Notebooks and evaluation plots to GitHub once finalized.',
      'Test explainability methods to inspect which features drive anomaly flags.',
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Jupyter Notebook'],
    image: '/images/project-ai-pipeline.jpg',
    imageAlt: 'Isometric neural computation lattice illustrating structured AI anomaly detection study',
    timeframe: 'In Progress',
    datasetOrEnvironment: 'Controlled sample log datasets (local Python environment)',
  },
  {
    slug: 'intelligent-document-analysis-pipeline',
    title: 'Intelligent Technical Document Analyzer',
    category: 'AI Engineering',
    status: 'Upcoming',
    summary:
      'Planned NLP and LLM application for summarizing technical security advisories and extracting structured action items safely.',
    overview:
      'An upcoming AI Engineering project aimed at learning document chunking, retrieval grounding, and prompt-injection defense when processing untrusted technical text.',
    problemStatement:
      'Security practitioners and learners read lengthy advisories and documentation; summarizing them reliably requires strict grounding to avoid hallucinated remediation steps.',
    objectives: [
      'Implement deterministic text chunking and metadata tagging in Python.',
      'Evaluate retrieval relevance and citation accuracy against source paragraphs.',
      'Apply input sanitization to reduce prompt-injection risks.',
    ],
    architecture:
      'Document loader -> structured chunker -> embedding / retrieval index -> grounded LLM synthesis with source citations.',
    methodology:
      'Define a small evaluation set of public technical advisories and manually verify whether generated summaries preserve exact version numbers and caveats.',
    implementation: 'Scoped and queued as an upcoming learning build.',
    findings: [
      'Project not yet built — findings will be documented once implementation begins.',
    ],
    results: 'Upcoming project — planned after completing core NLP and evaluation exercises.',
    limitations: [
      'Not yet implemented; architectural design is subject to refinement during prototyping.',
    ],
    futureImprovements: [
      'Add automated citation verification checks.',
      'Publish source repository once prototype reaches a verifiable baseline.',
    ],
    technologies: ['Python', 'NLP', 'Hugging Face', 'LLM APIs', 'Evaluation'],
    image: '/images/hero-cyber-mesh.jpg',
    imageAlt: 'Interconnected geometric nodes representing structured document retrieval and AI analysis',
    timeframe: 'Upcoming',
    datasetOrEnvironment: 'Public technical documentation & advisory samples (planned)',
  },
  {
    slug: 'data-classification-baseline-lab',
    title: 'Supervised Data Classification Lab',
    category: 'AI Engineering',
    status: 'Upcoming',
    summary:
      'Planned foundational machine learning exercise comparing classical classification algorithms and cross-validation workflows in Scikit-learn.',
    overview:
      'A structured upcoming learning project focused on core machine learning mathematics, train/test splitting, confusion matrices, and overfitting diagnostics.',
    problemStatement:
      'Jumping straight into deep neural networks without mastering classical baselines makes it harder to diagnose data quality issues or select appropriate models.',
    objectives: [
      'Implement clean exploratory data analysis (EDA) workflows with Pandas.',
      'Train and compare logistic regression, decision trees, and random forest baselines.',
      'Document confusion matrices and error analysis clearly.',
    ],
    architecture: 'Jupyter Notebook EDA -> Scikit-learn Pipeline -> Cross-validation & error analysis report.',
    methodology: 'Use standardized cross-validation folds and track every hyperparameter change reproducibly.',
    implementation: 'Planned milestone in the AI Engineering learning track.',
    findings: ['Upcoming lab — experimental notes will be added upon completion.'],
    results: 'Upcoming project — awaiting completion of prerequisite statistics review.',
    limitations: ['Planned educational exercise; not yet started.'],
    futureImprovements: ['Extend comparison to lightweight PyTorch tabular baselines.'],
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Jupyter Notebook'],
    image: '/images/project-ai-pipeline.jpg',
    imageAlt: 'Technical lattice representing supervised machine learning classification pipelines',
    timeframe: 'Upcoming',
    datasetOrEnvironment: 'Standard open benchmark datasets (planned)',
  },
];
