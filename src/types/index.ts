export interface Profile {
  id: string;
  full_name: string;
  title: string;
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  linkedin_url: string;
  github_url: string;
  leetcode_url?: string;
  hackerrank_url?: string;
  codechef_url?: string;
  geeksforgeeks_url?: string;
  portfolio_url?: string;
  profile_image_url?: string;
  cover_image_url?: string;
  resume_url?: string;
  availability_status: string;
  preferred_locations: string[];
  employment_types: string[];
  notice_period?: string;
  years_experience: number;
  projects_count: number;
  technologies_count: number;
  github_repos_count: number;
  created_at: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  company_name: "Virinchi Limited";
  company_logo_url?: string;
  role: "Full Stack Developer";
  employment_type: "Full-Time";
  start_date: "15-09-2025";
  end_date?: "28-05-2026";
  is_current: false;
  location?: "Hyderabad, India";
  description?: "Working on V23 Health Care Platform, developing Spring Boot REST APIs and React frontend components.";
  responsibilities: string[];
  technologies: string[];
  project_name?: string;
  project_description?: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Internship {
  id: string;
  company_name: string;
  company_logo_url?: string;
  role: string;
  start_date: string;
  end_date: string;
  location?: string;
  description?: string;
  skills_learned: string[];
  technologies: string[];
  certificate_url?: string;
  certificate_preview_url?: string;
  credential_id?: string;
  verification_url?: string;
  gallery_images: string[];
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  tagline?: string;
  description: string;
  long_description?: string;
  problem_statement?: string;
  solution?: string;
  architecture?: string;
  database_design?: string;
  api_design?: string;
  challenges?: string;
  implementation_details?: string;
  outcomes?: string;
  lessons_learned?: string;
  future_improvements?: string;
  technologies: string[];
  features: string[];
  api_count?: number;
  database_tables_count?: number;
  auth_modules_count?: number;
  screens_count?: number;
  key_features_count?: number;
  performance_improvements?: string;
  github_url?: string;
  live_demo_url?: string;
  case_study_url?: string;
  cover_image_url?: string;
  demo_video_url?: string;
  architecture_diagram_url?: string;
  database_diagram_url?: string;
  is_featured: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  caption?: string;
  order_index: number;
  created_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon_url?: string;
  color?: string;
  is_primary: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  credential_id?: string;
  credential_url?: string;
  issue_date?: string;
  expiry_date?: string;
  description?: string;
  certificate_url?: string;
  preview_url?: string;
  badge_url?: string;
  skills: string[];
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface TimelineEvent {
  id: string;
  year: number;
  month?: number;
  title: string;
  description?: string;
  event_type: 'education' | 'job' | 'internship' | 'project' | 'skill' | 'milestone';
  icon: string;
  color: string;
  company?: string;
  role?: string;
  is_achievement: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  title: string;
  description?: string;
  icon: string;
  features: string[];
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface MediaFile {
  id: string;
  filename: string;
  original_filename?: string;
  file_url: string;
  file_type?: string;
  file_size?: number;
  folder: string;
  alt_text?: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface GitHubStats {
  id: string;
  username: string;
  followers: number;
  following: number;
  public_repos: number;
  total_stars: number;
  total_commits: number;
  contribution_streak: number;
  top_languages: string[];
  pinned_repos: PinnedRepo[];
  contribution_graph_url?: string;
  last_updated: string;
}

export interface PinnedRepo {
  name: string;
  description: string;
  url: string;
  stars: number;
  forks: number;
  language: string;
}

export interface CodingProfile {
  id: string;
  platform: string;
  profile_url?: string;
  username?: string;
  rating?: number;
  rank?: string;
  problems_solved: number;
  contests_participated: number;
  badges: string[];
  stats: Record<string, unknown>;
  last_updated: string;
}

export interface LearningGoal {
  id: string;
  title: string;
  description?: string;
  icon: string;
  progress: number;
  is_current: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export type SkillCategory = 'Languages' | 'Backend' | 'Frontend' | 'Database' | 'Tools';

export interface SkillGroup {
  category: string;
  skills: Skill[];
}
