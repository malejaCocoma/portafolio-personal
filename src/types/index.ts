export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image_url?: string;
  project_url?: string;
  github_url?: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email?: string;
}