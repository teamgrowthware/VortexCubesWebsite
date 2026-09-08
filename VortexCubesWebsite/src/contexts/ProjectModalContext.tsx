/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { AdminProject } from '../lib/api';

export type ModalProject = AdminProject & {
  title?: string;
  fullDescription?: string;
};

interface ProjectModalContextValue {
  selectedProject: ModalProject | null;
  openModal: (project: ModalProject) => void;
  closeModal: () => void;
}

const ProjectModalContext = createContext<ProjectModalContextValue | null>(null);

export function ProjectModalProvider({ children }: { children: ReactNode }) {
  const [selectedProject, setSelectedProject] = useState<ModalProject | null>(null);

  const openModal = useCallback((project: ModalProject) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  }, []);

  return (
    <ProjectModalContext.Provider value={{ selectedProject, openModal, closeModal }}>
      {children}
    </ProjectModalContext.Provider>
  );
}

export function useProjectModal() {
  const ctx = useContext(ProjectModalContext);
  if (!ctx) {
    throw new Error('useProjectModal must be used within a ProjectModalProvider');
  }
  return ctx;
}
