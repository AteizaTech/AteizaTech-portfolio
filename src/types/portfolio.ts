export type ProjectCategory = 'AI Engineering' | 'Cybersecurity';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Upcoming';

export type ProjectFilter =
  | 'All Projects'
  | 'AI Engineering'
  | 'Cybersecurity'
  | 'Completed'
  | 'In Progress'
  | 'Upcoming';

export type LearningStatus =
  | 'Exploring'
  | 'Currently Learning'
  | 'Practicing'
  | 'Used in Projects';

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  architecture: string;
  methodology: string;
  implementation: string;
  findings: string[];
  results: string;
  limitations: string[];
  lessonsLearned?: string[];
  futureImprovements: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
  timeframe: string;
  datasetOrEnvironment?: string;
}

export interface ToolkitItem {
  name: string;
  status: LearningStatus;
  context: string;
}

export interface ToolkitCategory {
  id: string;
  discipline: ProjectCategory;
  title: string;
  description: string;
  items: ToolkitItem[];
}

export interface LearningArea {
  name: string;
  status: LearningStatus;
  notes: string;
}

export interface ResearchArticle {
  slug: string;
  title: string;
  category: ProjectCategory;
  publicationDate: string;
  status: 'Drafting' | 'Lab Note' | 'Published Note';
  summary: string;
  content: string[];
  technologies: string[];
  relatedProjectSlug?: string;
  references: string[];
}

export interface LearningMilestone {
  id: string;
  stage: string;
  timeframe: string;
  discipline: ProjectCategory;
  kind: 'Completed Milestone' | 'Ongoing Activity' | 'Future Objective';
  title: string;
  summary: string;
  details: string[];
}

export interface SecurityLabEnvironment {
  id: string;
  name: string;
  operatingSystem: string;
  topology: string;
  tools: string[];
  objectives: string[];
  methodology: string;
  observations: string[];
  authorizationNote: string;
}

export interface NavItem {
  label: string;
  href: string;
}
