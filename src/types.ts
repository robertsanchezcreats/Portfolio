/**
 * Type definitions for the portfolio application
 */

export interface Project {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  stack: string[];
  metric: string;
  icon: string;
  architecture: string[];
  outcomes: string[];
  /** Only set on personal builds — real production work leaves this undefined. */
  status?: 'in-progress' | 'planned' | 'shipped';
  /** 0–100, only meaningful when status is 'in-progress'. */
  progress?: number;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export type SkillRow = [string, ...string[]];

export interface Certification {
  name: string;
}
