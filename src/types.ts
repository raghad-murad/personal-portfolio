export interface ProjectCover {
  /** A real screenshot. When set, it is shown instead of the drawn cover. */
  image?: string;
  imageAlt?: string;
  /** For the drawn cover: a few real lines from the project (terminal output or code). */
  lines?: string[];
}

export interface Project {
  id: string;
  title: string;
  /** One short line under the title. */
  tagline: string;
  context: string;
  period: string;
  /** e.g. "Team of 3" — leave empty for solo work. */
  team?: string;
  /** What I did, when it was a team project. */
  role?: string;
  description: string;
  /** Optional shorter line for the small cards. Falls back to description. */
  summary?: string;
  highlights: string[];
  tech: string[];
  github?: string;
  demo?: string;
  cover: ProjectCover;
}

export interface SmallProject {
  title: string;
  text: string;
  tech: string;
  github: string;
}

export interface Collection {
  title: string;
  text: string;
  github: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Certificate {
  label: string;
  note?: string;
  /** Google Drive link. Empty hides the link. */
  url: string;
}

export interface TimelineEntry {
  kind: 'work' | 'education' | 'course';
  title: string;
  organization: string;
  location?: string;
  dates: string;
  description: string;
  points: string[];
  certificates?: Certificate[];
}
