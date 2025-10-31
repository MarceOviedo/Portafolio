
export interface Question {
  id: keyof Answers;
  label: string;
  placeholder: string;
  type: 'text' | 'textarea';
  info?: string;
}

export interface Answers {
  fullName: string;
  headline: string;
  passion: string;
  skills: string;
  project: string;
}

export interface Project {
    name: string;
    description: string;
    technologies: string[];
}

export interface PortfolioData {
  fullName: string;
  headline: string;
  professionalSummary: string;
  skills: string[];
  project: Project;
}
