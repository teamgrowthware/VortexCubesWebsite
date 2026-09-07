import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { adminApi } from '../../lib/api';

type ProjectStatus =
  | 'Completed'
  | 'In Progress'
  | 'Review'
  | 'On Hold';

interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  progress: number;

  image?: string;
  video?: string;

  description: string;
  details: string;

  projectLink?: string;
  githubLink?: string;

  technologies: string;

  startDate?: string;
  endDate?: string;

  featured: boolean;
}

interface ProjectFormData {
  projectName: string;
  client: string;
  description: string;
  details: string;

  projectLink: string;
  githubLink: string;

  technologies: string;

  status: ProjectStatus;
  progress: number;

  startDate: string;
  endDate: string;

  featured: boolean;

  image: File | null;
  video: File | null;
}

/* =========================================================
   INITIAL DATA
========================================================= */

const INITIAL_PROJECTS: Project[] = [];

/* =========================================================
   EMPTY FORM
========================================================= */

const EMPTY_FORM: ProjectFormData = {
  projectName: '',
  client: '',

  description: '',
  details: '',

  projectLink: '',
  githubLink: '',

  technologies: '',

  status: 'Completed',
  progress: 100,

  startDate: '',
  endDate: '',

  featured: false,

  image: null,
  video: null,
};

/* =========================================================
   COMPONENT
========================================================= */

const Projects: React.FC = () => {
  /* -------------------------------------------------------
     STATE
  ------------------------------------------------------- */

  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState<ProjectFormData>(EMPTY_FORM);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    adminApi
      .projects()
      .then(setProjects)
      .catch((error) => {
        console.error(error);
        alert(error instanceof Error ? error.message : 'Failed to load projects');
      });
  }, []);

  /* -------------------------------------------------------
     CLEANUP OBJECT URL
  ------------------------------------------------------- */

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }

      if (videoPreview?.startsWith('blob:')) {
        URL.revokeObjectURL(videoPreview);
      }
    };
  }, [imagePreview, videoPreview]);

  /* -------------------------------------------------------
     ESCAPE KEY
  ------------------------------------------------------- */

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      if (showForm) {
        closeForm();
      }

      if (showDetails) {
        closeDetails();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [showForm, showDetails]);

  /* =======================================================
     FILTERED PROJECTS
  ======================================================= */

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesSearch =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.client.toLowerCase().includes(query) ||
        project.technologies.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === 'All' || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [projects, search, statusFilter]);

  /* =======================================================
     PAGINATION
  ======================================================= */

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);

  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredProjects.slice(startIndex, endIndex);
  }, [filteredProjects, currentPage, itemsPerPage]);

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const goToPreviousPage = () => {
    goToPage(currentPage - 1);
  };

  const goToNextPage = () => {
    goToPage(currentPage + 1);
  };

  const goToFirstPage = () => {
    goToPage(1);
  };

  const goToLastPage = () => {
    goToPage(totalPages);
  };

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  /* =======================================================
     STATISTICS
  ======================================================= */

  const statistics = useMemo(() => {
    const total = projects.length;

    const completed = projects.filter(
      (project) => project.status === 'Completed'
    ).length;

    const inProgress = projects.filter(
      (project) => project.status === 'In Progress'
    ).length;

    const review = projects.filter(
      (project) => project.status === 'Review'
    ).length;

    return {
      total,
      completed,
      inProgress,
      review,
    };
  }, [projects]);

  /* =======================================================
     FORM INPUT
  ======================================================= */

  const handleInputChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const target = event.target;
    const { name, value, type } = target;

    if (type === 'checkbox') {
      const checkbox = target as HTMLInputElement;

      setFormData((previous) => ({
        ...previous,
        [name]: checkbox.checked,
      }));

      return;
    }

    if (type === 'number') {
      setFormData((previous) => ({
        ...previous,
        [name]: Math.min(100, Math.max(0, Number(value))),
      }));

      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =======================================================
     FILE INPUT
  ======================================================= */

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const fieldName = event.target.name;

    if (fieldName === 'image') {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
      }

      if (imagePreview?.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }

      setFormData((previous) => ({
        ...previous,
        image: file,
      }));

      setImagePreview(URL.createObjectURL(file));
    }

    if (fieldName === 'video') {
      if (!file.type.startsWith('video/')) {
        alert('Please select a valid video file.');
        return;
      }

      if (videoPreview?.startsWith('blob:')) {
        URL.revokeObjectURL(videoPreview);
      }

      setFormData((previous) => ({
        ...previous,
        video: file,
      }));

      setVideoPreview(URL.createObjectURL(file));
    }
  };

  /* =======================================================
     OPEN CREATE FORM
  ======================================================= */

  const openCreateForm = useCallback(() => {
    setEditingProject(null);
    setFormData({
      ...EMPTY_FORM,
    });

    setImagePreview(null);
    setVideoPreview(null);

    setShowForm(true);
  }, []);

  /* =======================================================
     OPEN EDIT FORM
  ======================================================= */

  const openEditForm = (project: Project) => {
    setEditingProject(project);

    setFormData({
      projectName: project.name,
      client: project.client,
      description: project.description,
      details: project.details,
      projectLink: project.projectLink || '',
      githubLink: project.githubLink || '',
      technologies: project.technologies,
      status: project.status || 'Completed',
      progress: project.progress ?? 100,
      startDate: project.startDate || '',
      endDate: project.endDate || '',
      featured: project.featured,
      image: null,
      video: null,
    });

    setImagePreview(project.image || null);
    setVideoPreview(project.video || null);

    setShowDetails(false);
    setShowForm(true);
  };

  /* =======================================================
     CLOSE FORM
  ======================================================= */

  const closeForm = () => {
    setShowForm(false);
    setEditingProject(null);

    if (imagePreview?.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }

    if (videoPreview?.startsWith('blob:')) {
      URL.revokeObjectURL(videoPreview);
    }

    setImagePreview(null);
    setVideoPreview(null);

    setFormData({
      ...EMPTY_FORM,
    });

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }

    if (videoInputRef.current) {
      videoInputRef.current.value = '';
    }
  };

  /* =======================================================
     CREATE / UPDATE
  ======================================================= */

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!formData.projectName.trim()) {
      alert('Project name is required.');
      return;
    }

    if (!formData.client.trim()) {
      alert('Client name is required.');
      return;
    }

    if (!formData.description.trim()) {
      alert('Project description is required.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('projectName', formData.projectName.trim());
      payload.append('client', formData.client.trim());
      payload.append('description', formData.description.trim());
      payload.append('details', formData.details.trim());
      payload.append('projectLink', formData.projectLink.trim());
      payload.append('githubLink', formData.githubLink.trim());
      payload.append('technologies', formData.technologies.trim());
      payload.append('status', formData.status || 'Completed');
      payload.append('progress', String(formData.progress ?? 100));
      payload.append('startDate', formData.startDate || '');
      payload.append('endDate', formData.endDate || '');
      payload.append('featured', String(formData.featured));
      if (formData.image) payload.append('image', formData.image);
      if (formData.video) payload.append('video', formData.video);

      const saved = await adminApi.saveProject(
        editingProject?.id ?? null,
        payload
      );

      setProjects((previousProjects) => {
        if (editingProject) {
          return previousProjects.map((project) =>
            project.id === editingProject.id ? saved : project
          );
        }
        return [saved, ...previousProjects];
      });

      alert(
        editingProject
          ? 'Project updated successfully!'
          : 'Project created successfully!'
      );

      closeForm();
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to save project.');
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =======================================================
     DELETE
  ======================================================= */

  const deleteProject = async (project: Project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"?`
    );

    if (!confirmed) return;

    try {
      await adminApi.deleteProject(project.id);
      setProjects((previousProjects) =>
        previousProjects.filter((item) => item.id !== project.id)
      );

      if (selectedProject?.id === project.id) {
        closeDetails();
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to delete project.');
    }
  };

  /* =======================================================
     VIEW DETAILS
  ======================================================= */

  const viewProject = (project: Project) => {
    setSelectedProject(project);
    setShowDetails(true);
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedProject(null);
  };

  /* =======================================================
     EXTERNAL LINK
  ======================================================= */

  const openExternalLink = (url?: string) => {
    if (!url || url === '#') {
      alert('This project does not have a valid link yet.');
      return;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  /* =======================================================
     STATUS COLOR
  ======================================================= */

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case 'Completed':
        return {
          color: '#4ade80',
          background: 'rgba(74,222,128,0.08)',
        };

      case 'Review':
        return {
          color: '#facc15',
          background: 'rgba(250,204,21,0.08)',
        };

      case 'On Hold':
        return {
          color: '#f87171',
          background: 'rgba(248,113,113,0.08)',
        };

      default:
        return {
          color: '#60a5fa',
          background: 'rgba(59,130,246,0.08)',
        };
    }
  };

  /* =======================================================
     PAGINATION COMPONENT
  ======================================================= */

  const PaginationControls = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <div className="pagination-controls">
        <button
          type="button"
          onClick={goToFirstPage}
          disabled={currentPage === 1}
          className="pagination-btn"
        >
          «
        </button>

        <button
          type="button"
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
          className="pagination-btn"
        >
          ‹
        </button>

        {startPage > 1 && (
          <>
            <button
              type="button"
              onClick={() => goToPage(1)}
              className="pagination-btn"
            >
              1
            </button>
            {startPage > 2 && <span className="pagination-ellipsis">…</span>}
          </>
        )}

        {pageNumbers.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => goToPage(page)}
            className={`pagination-btn ${page === currentPage ? 'pagination-active' : ''}`}
          >
            {page}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="pagination-ellipsis">…</span>}
            <button
              type="button"
              onClick={() => goToPage(totalPages)}
              className="pagination-btn"
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          className="pagination-btn"
        >
          ›
        </button>

        <button
          type="button"
          onClick={goToLastPage}
          disabled={currentPage === totalPages}
          className="pagination-btn"
        >
          »
        </button>

        <span className="pagination-info">
          {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
        </span>
      </div>
    );
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="projects-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="projects-header">
        <div>
          <h1>Projects</h1>
          <p>Manage your portfolio projects</p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="projects-primary-btn"
        >
          + New Project
        </button>
      </header>

      {/* =================================================
          STATISTICS
      ================================================= */}

      <div className="projects-stats">
        <div className="projects-stat-card">
          <div className="stat-top">
            <span className="stat-title">TOTAL PROJECTS</span>
          </div>
          <div className="stat-value">{statistics.total}</div>
          <div className="stat-description">All portfolio items</div>
        </div>

        <div className="projects-stat-card">
          <div className="stat-top">
            <span className="stat-title">COMPLETED</span>
          </div>
          <div className="stat-value">{statistics.completed}</div>
          <div className="stat-description">Finished projects</div>
        </div>

        <div className="projects-stat-card">
          <div className="stat-top">
            <span className="stat-title">IN PROGRESS</span>
          </div>
          <div className="stat-value">{statistics.inProgress}</div>
          <div className="stat-description">Active projects</div>
        </div>

        <div className="projects-stat-card">
          <div className="stat-top">
            <span className="stat-title">IN REVIEW</span>
          </div>
          <div className="stat-value">{statistics.review}</div>
          <div className="stat-description">Under review</div>
        </div>
      </div>

      {/* =================================================
          SEARCH + FILTER
      ================================================= */}

      <div className="projects-controls">
        <div className="projects-search">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects..."
            className="projects-search-input"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value as 'All' | ProjectStatus)
          }
          className="projects-filter-select"
        >
          <option value="All">All Status</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
          <option value="Review">Review</option>
          <option value="On Hold">On Hold</option>
        </select>
      </div>

      {/* =================================================
          PROJECT GRID
      ================================================= */}

      {filteredProjects.length === 0 ? (
        <div className="projects-empty">
          <div className="empty-icon">📁</div>
          <h3>No projects found</h3>
          <p>Try changing your search or filter.</p>
        </div>
      ) : (
        <>
          <div className="projects-grid">
            {paginatedProjects.map((project) => {
              const status = getStatusColor(project.status);

              return (
                <div key={project.id} className="project-card">
                  {/* IMAGE */}
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                      className="project-card-image"
                    />
                  ) : (
                    <div className="project-card-image-placeholder">
                      No Image
                    </div>
                  )}

                  {/* FEATURED */}
                  {project.featured && (
                    <span className="project-featured-badge">Featured</span>
                  )}

                  {/* CONTENT */}
                  <div className="project-card-content">
                    <div className="project-card-header">
                      <div className="project-card-title">
                        <h3>{project.name}</h3>
                        <p>{project.client}</p>
                      </div>

                      <span
                        className="project-status-badge"
                        style={{
                          color: status.color,
                          background: status.background,
                        }}
                      >
                        {project.status}
                      </span>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="project-card-description">
                      {project.description}
                    </p>

                    {/* TECHNOLOGIES */}
                    <div className="project-card-tech">
                      {project.technologies
                        .split(',')
                        .slice(0, 5)
                        .map((tech) => (
                          <span key={tech}>
                            {tech.trim()}
                          </span>
                        ))}
                    </div>

                    {/* ACTIONS */}
                    <div className="project-card-actions">
                      <button
                        type="button"
                        onClick={() => viewProject(project)}
                        className="project-action-btn"
                      >
                        View
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditForm(project)}
                        className="project-action-btn"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => openExternalLink(project.projectLink)}
                        className="project-action-btn project-action-link"
                      >
                        Live Project ↗
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteProject(project)}
                        className="project-action-btn project-action-delete"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* =================================================
              PAGINATION
          ================================================= */}

          {totalPages > 1 && <PaginationControls />}
        </>
      )}

      {/* =================================================
          CREATE / EDIT MODAL
      ================================================= */}

      {showForm && (
        <div
          className="admin-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeForm();
            }
          }}
        >
          <div className="admin-modal">
            {/* HEADER */}
            <div className="modal-header">
              <div>
                <h2>{editingProject ? 'Edit Project' : 'Create New Project'}</h2>
                <p>
                  {editingProject
                    ? 'Update project information'
                    : 'Add a new project to your portfolio'}
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="modal-close-btn"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* MEDIA */}
              <div className="modal-two-column">
                <div>
                  <label className="modal-label">Project Image</label>
                  <input
                    ref={imageInputRef}
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="modal-file-input"
                  />
                  {imagePreview && (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="modal-image-preview"
                    />
                  )}
                </div>

                <div>
                  <label className="modal-label">Project Video</label>
                  <input
                    ref={videoInputRef}
                    type="file"
                    name="video"
                    accept="video/*"
                    onChange={handleFileChange}
                    className="modal-file-input"
                  />
                  {videoPreview && (
                    <video
                      src={videoPreview}
                      controls
                      className="modal-video-preview"
                    />
                  )}
                </div>
              </div>

              {/* NAME + CLIENT */}
              <div className="modal-two-column">
                <div className="modal-field">
                  <label className="modal-label">Project Name *</label>
                  <input
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleInputChange}
                    placeholder="E-Commerce Platform"
                    required
                    className="modal-input"
                  />
                </div>

                <div className="modal-field">
                  <label className="modal-label">Client Name *</label>
                  <input
                    type="text"
                    name="client"
                    value={formData.client}
                    onChange={handleInputChange}
                    placeholder="ABC Corporation"
                    required
                    className="modal-input"
                  />
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="modal-field">
                <label className="modal-label">Short Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Write a short project description..."
                  rows={3}
                  required
                  className="modal-textarea"
                />
              </div>

              {/* DETAILS */}
              <div className="modal-field">
                <label className="modal-label">Project Details</label>
                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleInputChange}
                  placeholder="Write complete project details..."
                  rows={5}
                  className="modal-textarea"
                />
              </div>

              {/* LINKS */}
              <div className="modal-two-column">
                <div className="modal-field">
                  <label className="modal-label">Project Link</label>
                  <input
                    type="url"
                    name="projectLink"
                    value={formData.projectLink}
                    onChange={handleInputChange}
                    placeholder="https://example.com"
                    className="modal-input"
                  />
                </div>

                <div className="modal-field">
                  <label className="modal-label">GitHub Link</label>
                  <input
                    type="url"
                    name="githubLink"
                    value={formData.githubLink}
                    onChange={handleInputChange}
                    placeholder="https://github.com/username/project"
                    className="modal-input"
                  />
                </div>
              </div>

              {/* TECHNOLOGIES */}
              <div className="modal-field">
                <label className="modal-label">Technologies</label>
                <input
                  type="text"
                  name="technologies"
                  value={formData.technologies}
                  onChange={handleInputChange}
                  placeholder="React, Node.js, MongoDB, AWS"
                  className="modal-input"
                />
                <small className="modal-hint">
                  Separate technologies using commas.
                </small>
              </div>

              {/* FEATURED */}
              <label className="modal-checkbox">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                />
                Show as Featured Project
              </label>

              {/* BUTTONS */}
              <div className="modal-actions">
                <button
                  type="button"
                  onClick={closeForm}
                  className="modal-cancel-btn"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="modal-submit-btn"
                  style={{ opacity: isSubmitting ? 0.6 : 1 }}
                >
                  {isSubmitting
                    ? 'Saving...'
                    : editingProject
                    ? 'Update Project'
                    : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================
          PROJECT DETAILS MODAL
      ================================================= */}

      {showDetails && selectedProject && (
        <div
          className="admin-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDetails();
            }
          }}
        >
          <div className="admin-modal admin-modal-details">
            {/* HEADER */}
            <div className="modal-header">
              <div>
                <h2>{selectedProject.name}</h2>
                <p>{selectedProject.client}</p>
              </div>

              <button
                type="button"
                onClick={closeDetails}
                className="modal-close-btn"
              >
                ×
              </button>
            </div>

            {/* IMAGE */}
            {selectedProject.image && (
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="details-image"
              />
            )}

            {/* DETAILS */}
            <div className="details-grid">
              <div>
                <div className="detail-item">
                  <label>Status</label>
                  <span>{selectedProject.status}</span>
                </div>

                <div className="detail-item">
                  <label>Progress</label>
                  <span>{selectedProject.progress}%</span>
                </div>

                <div className="detail-item">
                  <label>Technologies</label>
                  <span>{selectedProject.technologies}</span>
                </div>
              </div>

              <div>
                <div className="detail-item">
                  <label>Start Date</label>
                  <span>{selectedProject.startDate || 'Not specified'}</span>
                </div>

                <div className="detail-item">
                  <label>End Date</label>
                  <span>{selectedProject.endDate || 'Not specified'}</span>
                </div>

                <div className="detail-item">
                  <label>Featured</label>
                  <span>{selectedProject.featured ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="details-section">
              <h4>Description</h4>
              <p>{selectedProject.description}</p>
            </div>

            {/* FULL DETAILS */}
            {selectedProject.details && (
              <div className="details-section">
                <h4>Project Details</h4>
                <p>{selectedProject.details}</p>
              </div>
            )}

            {/* VIDEO */}
            {selectedProject.video && (
              <div className="details-section">
                <h4>Project Video</h4>
                <video
                  src={selectedProject.video}
                  controls
                  className="details-video"
                />
              </div>
            )}

            {/* ACTIONS */}
            <div className="details-actions">
              {selectedProject.projectLink && (
                <button
                  type="button"
                  onClick={() => openExternalLink(selectedProject.projectLink)}
                  className="details-primary-btn"
                >
                  Open Project ↗
                </button>
              )}

              {selectedProject.githubLink && (
                <button
                  type="button"
                  onClick={() => openExternalLink(selectedProject.githubLink)}
                  className="details-secondary-btn"
                >
                  GitHub ↗
                </button>
              )}

              <button
                type="button"
                onClick={() => openEditForm(selectedProject)}
                className="details-secondary-btn"
              >
                Edit Project
              </button>

              <button
                type="button"
                onClick={() => deleteProject(selectedProject)}
                className="details-secondary-btn details-delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          CSS
      ================================================= */}

      <style>{projectStyles}</style>
    </div>
  );
};

/* =========================================================
   PROJECT CSS
========================================================= */

const projectStyles = `
  /* =========================================================
     PAGE CONTAINER
  ========================================================= */

  .projects-page {
    width: 100%;
    min-width: 0;
    max-width: calc(100% - 255px);
    margin-left: 255px;
    margin-top: 82px;
    padding: 30px 30px 40px;
    color: #ffffff;
    box-sizing: border-box;
    min-height: calc(100vh - 82px);
  }

  .projects-page *,
  .projects-page *::before,
  .projects-page *::after {
    box-sizing: border-box;
  }

  /* =========================================================
     HEADER
  ========================================================= */

  .projects-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 26px;
  }

  .projects-header h1 {
    margin: 0 !important;
    padding: 0 !important;
    color: #ffffff !important;
    font-size: 26px !important;
    line-height: 1.2 !important;
    font-weight: 700 !important;
    letter-spacing: -0.6px;
  }

  .projects-header p {
    margin: 7px 0 0 !important;
    padding: 0 !important;
    color: rgba(255,255,255,0.40) !important;
    font-size: 12px !important;
    line-height: 1.5 !important;
  }

  .projects-primary-btn {
    border: none;
    border-radius: 10px;
    padding: 11px 17px;
    background: linear-gradient(135deg, #2563eb, #6366f1);
    color: #ffffff;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 8px 25px rgba(37,99,235,0.20);
    transition: all 0.25s ease;
    white-space: nowrap;
  }

  .projects-primary-btn:hover {
    filter: brightness(1.08);
  }

  /* =========================================================
     STATISTICS
  ========================================================= */

  .projects-stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    margin-bottom: 20px;
  }

  .projects-stat-card {
    position: relative;
    min-width: 0;
    padding: 18px;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 15px;
    background: linear-gradient(145deg, rgba(255,255,255,0.065), rgba(255,255,255,0.018));
    box-shadow: 0 12px 35px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.025);
    transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .projects-stat-card:hover {
    transform: translateY(-2px);
    border-color: rgba(255,255,255,0.15);
    background: linear-gradient(145deg, rgba(255,255,255,0.085), rgba(255,255,255,0.025));
  }

  .stat-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .stat-title {
    color: rgba(255,255,255,0.40);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.12em;
  }

  .stat-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 10px;
    background: rgba(255,255,255,0.055);
    color: rgba(255,255,255,0.78);
    font-size: 14px;
  }

  .stat-value {
    margin-top: 14px;
    color: #ffffff;
    font-size: 28px;
    line-height: 1;
    font-weight: 700;
    letter-spacing: -0.8px;
  }

  .stat-description {
    margin-top: 9px;
    color: rgba(255,255,255,0.38);
    font-size: 10px;
    line-height: 1.4;
  }

  /* =========================================================
     CONTROLS
  ========================================================= */

  .projects-controls {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .projects-search {
    flex: 1;
    min-width: 220px;
    position: relative;
  }

  .search-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.35);
    font-size: 13px;
  }

  .projects-search-input {
    width: 100%;
    height: 46px;
    padding: 0 13px 0 38px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(255,255,255,0.045);
    color: #ffffff;
    outline: none;
    font-size: 12px;
    box-sizing: border-box;
    transition: all 0.25s ease;
  }

  .projects-search-input::placeholder {
    color: rgba(255,255,255,0.25);
  }

  .projects-search-input:focus {
    border-color: rgba(99,102,241,0.65) !important;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.08);
  }

  .projects-filter-select {
    width: 170px;
    height: 46px;
    padding: 0 13px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(255,255,255,0.045);
    color: #ffffff;
    outline: none;
    font-size: 12px;
    box-sizing: border-box;
    transition: all 0.25s ease;
    appearance: none;
    -webkit-appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='rgba(255,255,255,0.3)'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 13px center;
    cursor: pointer;
  }

  .projects-filter-select:focus {
    border-color: rgba(99,102,241,0.65) !important;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.08);
  }

  .projects-filter-select option {
    background: #111116;
    color: #ffffff;
  }

  /* =========================================================
     PROJECT GRID
  ========================================================= */

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    margin-bottom: 24px;
  }

  .project-card {
    background: linear-gradient(145deg, rgba(255,255,255,0.065), rgba(255,255,255,0.025));
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .project-card:hover {
    transform: translateY(-2px);
    border-color: rgba(255,255,255,0.15);
    background: linear-gradient(145deg, rgba(255,255,255,0.085), rgba(255,255,255,0.035));
  }

  .project-card-image {
    width: 100%;
    height: 180px;
    object-fit: cover;
    display: block;
  }

  .project-card-image-placeholder {
    height: 180px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #111827, #1e1b4b);
    color: rgba(255,255,255,0.35);
    font-size: 12px;
  }

  .project-featured-badge {
    position: absolute;
    top: 14px;
    right: 14px;
    padding: 5px 9px;
    border-radius: 999px;
    background: rgba(236,72,153,0.90);
    color: #ffffff;
    font-size: 9px;
    font-weight: 600;
  }

  .project-card-content {
    padding: 20px;
  }

  .project-card-header {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    align-items: flex-start;
  }

  .project-card-title {
    min-width: 0;
  }

  .project-card-title h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
  }

  .project-card-title p {
    margin: 5px 0 0;
    color: rgba(255,255,255,0.38);
    font-size: 11px;
  }

  .project-status-badge {
    flex-shrink: 0;
    padding: 6px 9px;
    border-radius: 999px;
    font-size: 9px;
    white-space: nowrap;
  }

  .project-card-description {
    margin: 14px 0 0;
    color: rgba(255,255,255,0.48);
    font-size: 11px;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .project-card-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 14px;
  }

  .project-card-tech span {
    padding: 5px 8px;
    border-radius: 6px;
    background: rgba(99,102,241,0.10);
    border: 1px solid rgba(99,102,241,0.15);
    color: #a5b4fc;
    font-size: 9px;
  }

  .project-card-progress {
    margin-top: 20px;
  }

  .progress-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 7px;
    color: rgba(255,255,255,0.40);
    font-size: 10px;
  }

  .progress-bar {
    height: 6px;
    border-radius: 999px;
    background: rgba(255,255,255,0.07);
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, #2563eb, #6366f1);
    transition: width 0.5s ease;
  }

  .project-card-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-top: 18px;
  }

  .project-action-btn {
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 8px;
    padding: 9px 12px;
    background: rgba(255,255,255,0.04);
    color: #ffffff;
    font-size: 10px;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .project-action-btn:hover {
    background: rgba(255,255,255,0.08);
  }

  .project-action-link {
    color: #93c5fd;
  }

  .project-action-delete {
    color: #f87171;
    border-color: rgba(239,68,68,0.15);
    background: rgba(239,68,68,0.06);
  }

  .project-action-delete:hover {
    background: rgba(239,68,68,0.12);
  }

  /* =========================================================
     PAGINATION
  ========================================================= */

  .pagination-controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 8px;
    flex-wrap: wrap;
    padding: 16px 0;
    border-top: 1px solid rgba(255,255,255,0.06);
  }

  .pagination-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 36px;
    height: 36px;
    padding: 0 10px;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px;
    background: rgba(255,255,255,0.035);
    color: rgba(255,255,255,0.65);
    font-size: 11px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .pagination-btn:hover:not(:disabled) {
    border-color: rgba(255,255,255,0.18);
    background: rgba(255,255,255,0.065);
    color: #ffffff;
  }

  .pagination-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .pagination-active {
    border-color: rgba(99,102,241,0.5);
    background: rgba(99,102,241,0.15);
    color: #ffffff;
  }

  .pagination-ellipsis {
    color: rgba(255,255,255,0.25);
    font-size: 11px;
    padding: 0 4px;
  }

  .pagination-info {
    margin-left: 12px;
    color: rgba(255,255,255,0.30);
    font-size: 10px;
  }

  /* =========================================================
     EMPTY STATE
  ========================================================= */

  .projects-empty {
    padding: 70px 20px;
    text-align: center;
    background: linear-gradient(145deg, rgba(255,255,255,0.065), rgba(255,255,255,0.025));
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 18px;
  }

  .empty-icon {
    font-size: 35px;
    margin-bottom: 12px;
  }

  .projects-empty h3 {
    margin: 0;
    font-size: 16px;
  }

  .projects-empty p {
    color: rgba(255,255,255,0.40);
    font-size: 12px;
  }

  /* =========================================================
     MODAL OVERLAY
  ========================================================= */

  .admin-modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(0,0,0,0.78);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    overflow-y: auto;
  }

  .admin-modal {
    width: 100%;
    max-width: 850px;
    max-height: 92vh;
    overflow-y: auto;
    padding: 30px;
    border-radius: 22px;
    background: linear-gradient(145deg, #111116, #0b0b0f);
    border: 1px solid rgba(255,255,255,0.12);
    box-shadow: 0 30px 100px rgba(0,0,0,0.65);
  }

  .admin-modal-details {
    max-width: 850px;
  }

  /* =========================================================
     MODAL HEADER
  ========================================================= */

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
  }

  .modal-header h2 {
    margin: 0;
    font-size: 21px;
  }

  .modal-header p {
    margin: 6px 0 0;
    color: rgba(255,255,255,0.40);
    font-size: 11px;
  }

  .modal-close-btn {
    width: 35px;
    height: 35px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(255,255,255,0.05);
    color: #ffffff;
    cursor: pointer;
    font-size: 20px;
    transition: all 0.25s ease;
  }

  .modal-close-btn:hover {
    background: rgba(255,255,255,0.10);
  }

  /* =========================================================
     MODAL FORM
  ========================================================= */

  .modal-two-column {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
    margin-bottom: 4px;
  }

  .modal-field {
    margin-bottom: 20px;
  }

  .modal-label {
    display: block;
    color: rgba(255,255,255,0.75);
    font-size: 11px;
    font-weight: 500;
    margin-bottom: 8px;
  }

  .modal-input {
    width: 100%;
    height: 46px;
    padding: 0 13px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(255,255,255,0.045);
    color: #ffffff;
    outline: none;
    font-size: 12px;
    box-sizing: border-box;
    transition: all 0.25s ease;
  }

  .modal-input::placeholder {
    color: rgba(255,255,255,0.25);
  }

  .modal-input:focus {
    border-color: rgba(99,102,241,0.65) !important;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.08);
  }

  .modal-textarea {
    width: 100%;
    padding: 12px 13px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.10);
    background: rgba(255,255,255,0.045);
    color: #ffffff;
    outline: none;
    font-size: 12px;
    box-sizing: border-box;
    resize: vertical;
    font-family: inherit;
    line-height: 1.6;
    transition: all 0.25s ease;
  }

  .modal-textarea::placeholder {
    color: rgba(255,255,255,0.25);
  }

  .modal-textarea:focus {
    border-color: rgba(99,102,241,0.65) !important;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.08);
  }

  .modal-file-input {
    width: 100%;
    padding: 12px;
    border-radius: 10px;
    border: 1px dashed rgba(255,255,255,0.15);
    background: rgba(255,255,255,0.035);
    color: rgba(255,255,255,0.55);
    font-size: 10px;
    cursor: pointer;
    box-sizing: border-box;
  }

  .modal-image-preview {
    width: 100%;
    height: 120px;
    object-fit: cover;
    border-radius: 10px;
    margin-top: 10px;
  }

  .modal-video-preview {
    width: 100%;
    height: 120px;
    object-fit: cover;
    border-radius: 10px;
    margin-top: 10px;
  }

  .modal-hint {
    display: block;
    margin-top: 6px;
    color: rgba(255,255,255,0.25);
    font-size: 9px;
  }

  .modal-checkbox {
    display: flex;
    align-items: center;
    gap: 9px;
    color: rgba(255,255,255,0.65);
    font-size: 12px;
    cursor: pointer;
    margin-top: 10px;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 28px;
    padding-top: 20px;
    border-top: 1px solid rgba(255,255,255,0.08);
  }

  .modal-cancel-btn {
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 10px;
    padding: 11px 20px;
    background: rgba(255,255,255,0.04);
    color: #ffffff;
    font-size: 11px;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .modal-cancel-btn:hover {
    background: rgba(255,255,255,0.08);
  }

  .modal-submit-btn {
    border: none;
    border-radius: 10px;
    padding: 11px 17px;
    background: linear-gradient(135deg, #2563eb, #6366f1);
    color: #ffffff;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 8px 25px rgba(37,99,235,0.20);
    transition: all 0.25s ease;
  }

  .modal-submit-btn:hover:not(:disabled) {
    filter: brightness(1.08);
  }

  /* =========================================================
     DETAILS MODAL
  ========================================================= */

  .details-image {
    width: 100%;
    height: 280px;
    object-fit: cover;
    border-radius: 14px;
    margin-bottom: 20px;
  }

  .details-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .detail-item {
    margin-bottom: 15px;
  }

  .detail-item label {
    display: block;
    color: rgba(255,255,255,0.30);
    font-size: 9px;
    margin-bottom: 5px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .detail-item span {
    color: rgba(255,255,255,0.75);
    font-size: 12px;
    line-height: 1.5;
  }

  .details-section {
    margin-top: 20px;
  }

  .details-section h4 {
    margin: 0 0 8px;
    font-size: 13px;
  }

  .details-section p {
    margin: 0;
    color: rgba(255,255,255,0.55);
    font-size: 12px;
    line-height: 1.7;
    white-space: pre-line;
  }

  .details-video {
    width: 100%;
    max-height: 400px;
    border-radius: 12px;
  }

  .details-actions {
    display: flex;
    gap: 10px;
    margin-top: 25px;
    flex-wrap: wrap;
  }

  .details-primary-btn {
    border: none;
    border-radius: 10px;
    padding: 11px 17px;
    background: linear-gradient(135deg, #2563eb, #6366f1);
    color: #ffffff;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 8px 25px rgba(37,99,235,0.20);
    transition: all 0.25s ease;
  }

  .details-primary-btn:hover {
    filter: brightness(1.08);
  }

  .details-secondary-btn {
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 8px;
    padding: 9px 12px;
    background: rgba(255,255,255,0.04);
    color: #ffffff;
    font-size: 10px;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .details-secondary-btn:hover {
    background: rgba(255,255,255,0.08);
  }

  .details-delete-btn {
    color: #f87171;
    border-color: rgba(239,68,68,0.15);
    background: rgba(239,68,68,0.06);
  }

  .details-delete-btn:hover {
    background: rgba(239,68,68,0.12);
  }

  /* =========================================================
     RESPONSIVE
  ========================================================= */

  @media (max-width: 1100px) {
    .projects-stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .projects-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 900px) {
    .projects-page {
      max-width: 100%;
      margin-left: 0;
      margin-top: 82px;
      padding: 20px 22px 30px;
    }
  }

  @media (max-width: 768px) {
    .projects-header {
      align-items: flex-start;
      flex-direction: column;
      margin-bottom: 20px;
    }

    .projects-header h1 {
      font-size: 22px !important;
    }

    .projects-header p {
      font-size: 11px !important;
    }

    .projects-stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .projects-stat-card {
      padding: 15px;
    }

    .stat-value {
      font-size: 25px;
    }

    .projects-grid {
      grid-template-columns: 1fr;
      gap: 14px;
    }

    .modal-two-column {
      grid-template-columns: 1fr !important;
    }

    .admin-modal {
      padding: 20px !important;
      max-height: 95vh !important;
    }

    .details-grid {
      grid-template-columns: 1fr !important;
    }
  }

  @media (max-width: 480px) {
    .projects-page {
      padding: 15px 12px 20px;
      margin-top: 72px;
    }

    .projects-stats {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .projects-controls {
      flex-direction: column;
    }

    .projects-filter-select {
      width: 100%;
    }

    .pagination-controls {
      gap: 4px;
    }

    .pagination-btn {
      min-width: 32px;
      height: 32px;
      font-size: 10px;
      padding: 0 7px;
    }

    .pagination-info {
      display: none;
    }

    .project-card-actions {
      grid-template-columns: 1fr 1fr;
    }

    .project-action-btn {
      font-size: 9px;
      padding: 8px 10px;
    }
  }
`;

export default Projects;