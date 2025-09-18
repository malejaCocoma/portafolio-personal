import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import type { Project } from '../types';

interface ProjectFormProps {
  project?: Project;
  onSubmit: (projectData: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => void;
  onCancel: () => void;
  loading?: boolean;
}

export function ProjectForm({ project, onSubmit, onCancel, loading }: ProjectFormProps) {
  const [formData, setFormData] = useState({
    title: project?.title || '',
    description: project?.description || '',
    technologies: project?.technologies.join(', ') || '',
    image_url: project?.image_url || '',
    project_url: project?.project_url || '',
    github_url: project?.github_url || '',
    featured: project?.featured || false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title: formData.title,
      description: formData.description,
      technologies: formData.technologies.split(',').map(tech => tech.trim()).filter(Boolean),
      image_url: formData.image_url || undefined,
      project_url: formData.project_url || undefined,
      github_url: formData.github_url || undefined,
      featured: formData.featured,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Title"
        value={formData.title}
        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
        required
      />
      
      <Textarea
        label="Description"
        value={formData.description}
        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
        rows={4}
        required
      />
      
      <Input
        label="Technologies (comma-separated)"
        value={formData.technologies}
        onChange={(e) => setFormData(prev => ({ ...prev, technologies: e.target.value }))}
        placeholder="React, TypeScript, Tailwind CSS"
      />
      
      <Input
        label="Image URL"
        type="url"
        value={formData.image_url}
        onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
        placeholder="https://example.com/image.jpg"
      />
      
      <Input
        label="Project URL"
        type="url"
        value={formData.project_url}
        onChange={(e) => setFormData(prev => ({ ...prev, project_url: e.target.value }))}
        placeholder="https://example.com"
      />
      
      <Input
        label="GitHub URL"
        type="url"
        value={formData.github_url}
        onChange={(e) => setFormData(prev => ({ ...prev, github_url: e.target.value }))}
        placeholder="https://github.com/username/repo"
      />
      
      <label className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={formData.featured}
          onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
          className="rounded"
        />
        <span className="text-sm text-gray-700">Featured project</span>
      </label>
      
      <div className="flex space-x-3 pt-4">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}