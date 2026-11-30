export type Home = {
  headline: string;
  intro: string;
  capabilities: string[];
  approach: string[]; // "Title | text" per line
};

export type Solution = { id: string; title: string; summary: string; points: string[] };

export type Project = {
  id: string;
  name: string;
  tagline: string;
  status: string;
  body: string;
  imageUrl?: string;
  imagePath?: string;
  published: boolean;
};

export type PhaseStatus = '' | 'done' | 'in progress' | 'planned' | 'long term';
export type Phase = { id: string; heading: string; status: PhaseStatus; text: string };

export type About = {
  body: string;
  founderName: string;
  founderRole: string;
  location: string;
  email: string;
  linkedin: string;
  legalNote: string;
};

export type SiteData = {
  home: Home;
  about: About;
  solutions: Solution[];
  projects: Project[];
  roadmap: Phase[];
};
export type SiteKey = keyof SiteData;
export const LIST_KEYS: SiteKey[] = ['solutions', 'projects', 'roadmap'];
