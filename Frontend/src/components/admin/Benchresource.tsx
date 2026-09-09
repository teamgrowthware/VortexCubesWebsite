import React, { useEffect, useMemo, useState } from "react";
import {
  getAdminBenchResources,
  createBenchResource,
  updateBenchResource,
  deleteBenchResource,
} from "../../services/benchResources";
import type { BenchResource, BenchResourcePayload } from "../../types/benchResources";
import { useAuth } from "../../contexts/AuthContext";

type AvailabilityStatus = "Immediate" | "Within 1 week" | "Within 2 weeks";

interface BenchFormPayload {
  role: string;
  experience: number;
  techStack: string[];
  monthlyRate: string;
  availability: AvailabilityStatus;
  isActive: boolean;
  sortOrder: number;
}

const TECH_OPTIONS = [
  "React",
  "Node.js",
  "TypeScript",
  "Next.js",
  "Vue.js",
  "Python",
  "Django",
  "UI/UX",
  "Full Stack",
  "DevOps",
  "AWS",
  "Docker",
  "Flutter",
  "React Native",
  "QA Engineer",
];

const emptyForm: BenchFormPayload = {
  role: "",
  experience: 1,
  techStack: [],
  monthlyRate: "",
  availability: "Immediate",
  isActive: true,
  sortOrder: 0,
};

interface StatCardProps {
  title: string;
  value: number;
  icon: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => (
  <div className="stat-card">
    <div className="stat-top">
      <span className="stat-title">{title}</span>
      <span className="stat-icon">{icon}</span>
    </div>
    <div className="stat-value">{value}</div>
  </div>
);

const StatusBadge: React.FC<{ isActive: boolean }> = ({ isActive }) => (
  <span className={`status-badge ${isActive ? "status-open" : "status-closed"}`}>
    {isActive ? "Active" : "Hidden"}
  </span>
);

interface ResourceCardProps {
  resource: BenchResource;
  onView: (resource: BenchResource) => void;
  onEdit: (resource: BenchResource) => void;
  onDelete: () => void;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  onView,
  onEdit,
  onDelete,
}) => (
  <div className="career-card">
    <div className="career-card-header">
      <div>
        <h3 className="career-title">{resource.role}</h3>
      </div>
      <StatusBadge isActive={resource.isActive ?? true} />
    </div>

    <div className="card-badges">
      <span className="info-tag type-tag">⚡ {resource.availability}</span>
      <span className="info-tag">💼 {resource.experience} yrs exp</span>
    </div>

    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginTop: "12px" }}>
      {resource.techStack?.slice(0, 5).map((tech) => (
        <span key={tech} className="info-tag">
          {tech}
        </span>
      ))}
    </div>

    <div className="career-salary">Rate: {resource.monthlyRate}</div>

    <div className="card-actions">
      <button
        type="button"
        className="action-button view-button"
        onClick={() => onView(resource)}
      >
        View
      </button>

      <button
        type="button"
        className="edit-button"
        onClick={() => onEdit(resource)}
      >
        Edit
      </button>

      <button
        type="button"
        className="delete-button"
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  </div>
);

interface ViewSectionProps {
  title: string;
  children: React.ReactNode;
}

const ViewSection: React.FC<ViewSectionProps> = ({ title, children }) => (
  <div className="view-section">
    <div className="view-section-title">{title}</div>
    {children}
  </div>
);

const MetaItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="meta-item">
    <div className="meta-label">{label}</div>
    <div className="meta-value">{value}</div>
  </div>
);

export const BenchResourceAdmin: React.FC = () => {
  const { token } = useAuth();
  const [resources, setResources] = useState<BenchResource[]>([]);
  const [formData, setFormData] = useState<BenchFormPayload>(emptyForm);
  const [customTechInput, setCustomTechInput] = useState("");

  const [search, setSearch] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState<"All" | AvailabilityStatus>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Hidden">("All");

  const [showForm, setShowForm] = useState(false);
  const [showView, setShowView] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedResource, setSelectedResource] = useState<BenchResource | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!token) return;
    getAdminBenchResources(token)
      .then((data) => setResources(Array.isArray(data) ? data : []))
      .catch((error) => {
        console.error("Failed to load bench resources:", error);
        alert(error instanceof Error ? error.message : "Failed to load bench resources");
      });
  }, [token]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: name === "experience" || name === "sortOrder" ? Number(value) : value,
    }));
  };

  const toggleTech = (tech: string) => {
    setFormData((prev) => {
      const exists = prev.techStack.includes(tech);
      return {
        ...prev,
        techStack: exists
          ? prev.techStack.filter((t) => t !== tech)
          : [...prev.techStack, tech],
      };
    });
  };

  const handleAddCustomTech = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && customTechInput.trim()) {
      e.preventDefault();
      const val = customTechInput.trim();
      if (!formData.techStack.includes(val)) {
        setFormData((prev) => ({
          ...prev,
          techStack: [...prev.techStack, val],
        }));
      }
      setCustomTechInput("");
    }
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setCustomTechInput("");
    setShowForm(true);
  };

  const openEditForm = (res: BenchResource) => {
    const id = res._id || res.id || null;
    setEditingId(id);

    setFormData({
      role: res.role,
      experience: res.experience,
      techStack: res.techStack || [],
      monthlyRate: res.monthlyRate,
      availability: (res.availability as AvailabilityStatus) || "Immediate",
      isActive: res.isActive ?? true,
      sortOrder: res.sortOrder ?? 0,
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
    setCustomTechInput("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.role.trim()) {
      alert("Please enter Role / Position.");
      return;
    }

    if (!formData.monthlyRate.trim()) {
      alert("Please enter Monthly Rate.");
      return;
    }

    if (formData.techStack.length === 0) {
      alert("Please add at least one technology to the tech stack.");
      return;
    }

    if (!token) {
      alert("Authentication token missing. Please log in again.");
      return;
    }

    setIsSaving(true);

    const payload: BenchResourcePayload = {
      role: formData.role.trim(),
      experience: Number(formData.experience),
      techStack: formData.techStack,
      monthlyRate: formData.monthlyRate.trim(),
      availability: formData.availability,
      isActive: formData.isActive,
      sortOrder: Number(formData.sortOrder),
    };

    try {
      if (editingId) {
        const updated = await updateBenchResource(editingId, payload, token);
        setResources((prev) =>
          prev.map((item) => ((item._id || item.id) === editingId ? updated : item))
        );
        alert("Bench Resource updated successfully!");
      } else {
        const created = await createBenchResource(payload, token);
        setResources((prev) => [created, ...prev]);
        alert("Bench Resource created successfully!");
      }

      closeForm();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to save resource.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id || !token) return;

    const resource = resources.find((item) => (item._id || item.id) === id);
    if (!resource) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${resource.role}"?`
    );

    if (!confirmed) return;

    try {
      await deleteBenchResource(id, token);
      setResources((prev) => prev.filter((item) => (item._id || item.id) !== id));

      if ((selectedResource?._id || selectedResource?.id) === id) {
        setSelectedResource(null);
        setShowView(false);
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to delete resource.");
    }
  };

  const viewResource = (res: BenchResource) => {
    setSelectedResource(res);
    setShowView(true);
  };

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    return resources.filter((res) => {
      const matchesSearch =
        !query ||
        res.role.toLowerCase().includes(query) ||
        res.monthlyRate.toLowerCase().includes(query) ||
        (res.techStack && res.techStack.some((t) => t.toLowerCase().includes(query)));

      const matchesAvailability =
        availabilityFilter === "All" || res.availability === availabilityFilter;

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Active" ? res.isActive : !res.isActive);

      return matchesSearch && matchesAvailability && matchesStatus;
    });
  }, [resources, search, availabilityFilter, statusFilter]);

  const stats = useMemo(
    () => ({
      total: resources.length,
      active: resources.filter((res) => res.isActive).length,
      immediate: resources.filter((res) => res.availability === "Immediate").length,
      hidden: resources.filter((res) => !res.isActive).length,
    }),
    [resources]
  );

  return (
    <div className="bench-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Bench Resources</h2>
          <p className="page-subtitle">Upload and manage internal talent ready for immediate client deployment</p>
        </div>

        <button type="button" className="primary-button" onClick={openAddForm}>
          + Add Candidate
        </button>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Candidates" value={stats.total} icon="👥" />
        <StatCard title="Active Profiles" value={stats.active} icon="🟢" />
        <StatCard title="Immediate Available" value={stats.immediate} icon="⚡" />
        <StatCard title="Hidden Profiles" value={stats.hidden} icon="🔒" />
      </div>

      <div className="toolbar">
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by role, rate, or skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>

        <select
          className="filter-select"
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value as "All" | AvailabilityStatus)}
        >
          <option value="All">All Availability</option>
          <option value="Immediate">Immediate</option>
          <option value="Within 1 week">Within 1 week</option>
          <option value="Within 2 weeks">Within 2 weeks</option>
        </select>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "All" | "Active" | "Hidden")}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Hidden">Hidden</option>
        </select>
      </div>

      {filteredResources.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💼</div>
          <h3>No bench resources found</h3>
          <p>Add your first deployable candidate profile.</p>
          <button type="button" className="primary-button" onClick={openAddForm}>
            + Add Candidate
          </button>
        </div>
      ) : (
        <div className="career-grid">
          {filteredResources.map((res) => {
            const id = res._id || res.id || "";
            return (
              <ResourceCard
                key={id}
                resource={res}
                onView={viewResource}
                onEdit={openEditForm}
                onDelete={() => handleDelete(id)}
              />
            );
          })}
        </div>
      )}

      {showForm && (
        <div
          className="modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeForm();
            }
          }}
        >
          <div className="form-modal">
            <div className="modal-header">
              <div>
                <h2>{editingId ? "Edit Resource" : "Add Bench Resource"}</h2>
                <p>Configure candidate details and skills</p>
              </div>

              <button type="button" className="close-button" onClick={closeForm}>
                ×
              </button>
            </div>

            <form className="career-form" onSubmit={handleSubmit}>
              <div className="field">
                <label>Role / Position *</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="form-input"
                  required
                />
              </div>

              <div className="field-grid">
                <div className="field">
                  <label>Experience (Years) *</label>
                  <input
                    type="number"
                    name="experience"
                    min="0"
                    max="40"
                    value={formData.experience}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="field">
                  <label>Monthly Rate *</label>
                  <input
                    type="text"
                    name="monthlyRate"
                    value={formData.monthlyRate}
                    onChange={handleChange}
                    placeholder="e.g. $4,500 / month"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="field-grid">
                <div className="field">
                  <label>Deployment Availability</label>
                  <select
                    name="availability"
                    value={formData.availability}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="Immediate">Immediate</option>
                    <option value="Within 1 week">Within 1 week</option>
                    <option value="Within 2 weeks">Within 2 weeks</option>
                  </select>
                </div>

                <div className="field">
                  <label>Display Sort Order</label>
                  <input
                    type="number"
                    name="sortOrder"
                    value={formData.sortOrder}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="field">
                <label>Tech Stack *</label>
                <div className="tech-tags-list" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
                  {TECH_OPTIONS.map((tech) => {
                    const isSelected = formData.techStack.includes(tech);
                    return (
                      <button
                        key={tech}
                        type="button"
                        className={`info-tag type-tag ${isSelected ? "selected-tech" : ""}`}
                        style={{
                          cursor: "pointer",
                          borderColor: isSelected ? "#fb923c" : undefined,
                          background: isSelected ? "rgba(251,146,60,0.15)" : undefined,
                          color: isSelected ? "#fb923c" : undefined,
                        }}
                        onClick={() => toggleTech(tech)}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  placeholder="Type custom technology and press Enter..."
                  value={customTechInput}
                  onChange={(e) => setCustomTechInput(e.target.value)}
                  onKeyDown={handleAddCustomTech}
                  className="form-input"
                />
                <small>Press Enter to add custom skills.</small>

                {formData.techStack.length > 0 && (
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "10px" }}>
                    {formData.techStack.map((tech) => (
                      <span
                        key={tech}
                        onClick={() => toggleTech(tech)}
                        style={{
                          background: "#fb923c",
                          color: "#000",
                          fontWeight: 600,
                          padding: "3px 8px",
                          borderRadius: "6px",
                          fontSize: "10px",
                          cursor: "pointer",
                        }}
                      >
                        {tech} ✕
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <label className="featured-check">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                />
                <span>
                  <strong>Visible to Public</strong>
                  <small>Show candidate on the public-facing bench directory.</small>
                </span>
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeForm}
                  disabled={isSaving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={isSaving}
                >
                  {isSaving
                    ? "Saving..."
                    : editingId
                    ? "Update Resource"
                    : "Save & Publish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showView && selectedResource && (
        <div
          className="modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowView(false);
            }
          }}
        >
          <div className="view-modal">
            <div className="modal-header">
              <div>
                <div className="view-status-row">
                  <StatusBadge isActive={selectedResource.isActive ?? true} />
                  <span className="info-tag type-tag">
                    ⚡ {selectedResource.availability}
                  </span>
                </div>
                <h2>{selectedResource.role}</h2>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowView(false)}
              >
                ×
              </button>
            </div>

            <div className="view-meta">
              <MetaItem label="Experience" value={`${selectedResource.experience} Years`} />
              <MetaItem label="Monthly Rate" value={selectedResource.monthlyRate} />
              <MetaItem label="Availability" value={selectedResource.availability} />
              <MetaItem
                label="Status"
                value={selectedResource.isActive !== false ? "Active" : "Hidden"}
              />
            </div>

            <ViewSection title="Tech Stack">
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {selectedResource.techStack?.map((tech) => (
                  <span key={tech} className="info-tag type-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </ViewSection>

            <div className="view-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowView(false)}
              >
                Close
              </button>

              <button
                type="button"
                className="edit-button"
                onClick={() => {
                  setShowView(false);
                  openEditForm(selectedResource);
                }}
              >
                Edit Resource
              </button>

              <button
                type="button"
                className="delete-button"
                onClick={() => handleDelete(selectedResource._id || selectedResource.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        * { box-sizing: border-box; }
        
        .bench-page {
          width: 100%;
          min-width: 0;
          max-width: calc(100% - 255px);
          margin-left: 255px;
          margin-top: 82px;
          padding: 30px 30px 40px;
          color: #fff;
          min-height: calc(100vh - 82px);
        }
        
        .page-header { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 25px; flex-wrap: wrap; }
        .page-title { margin: 0; font-size: 25px; font-weight: 600; }
        .page-subtitle { margin: 6px 0 0; color: rgba(255,255,255,.4); font-size: 12px; }
        .primary-button { display: inline-flex; align-items: center; justify-content: center; min-height: 42px; padding: 0 17px; border: none; border-radius: 10px; background: linear-gradient(135deg, #2563eb, #6366f1); color: #fff; font-size: 12px; font-weight: 600; cursor: pointer; transition: .2s ease; box-shadow: 0 8px 25px rgba(37,99,235,.2); }
        .primary-button:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(37,99,235,.3); }
        .primary-button:disabled { opacity: .5; cursor: not-allowed; transform: none; }
        .stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 15px; margin-bottom: 22px; }
        .stat-card { padding: 18px; border-radius: 15px; border: 1px solid rgba(255,255,255,.08); background: linear-gradient(145deg, rgba(255,255,255,.065), rgba(255,255,255,.025)); }
        .stat-top { display: flex; align-items: center; justify-content: space-between; }
        .stat-title { color: rgba(255,255,255,.42); font-size: 11px; }
        .stat-icon { width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border-radius: 9px; background: rgba(99,102,241,.1); }
        .stat-value { margin-top: 12px; font-size: 24px; font-weight: 600; }
        .toolbar { display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
        .search-box { flex: 1; min-width: 220px; height: 45px; display: flex; align-items: center; gap: 9px; padding: 0 13px; border-radius: 10px; border: 1px solid rgba(255,255,255,.09); background: rgba(255,255,255,.035); }
        .search-box input { width: 100%; height: 100%; border: none; outline: none; background: transparent; color: #fff; font-size: 12px; }
        .search-box input::placeholder { color: rgba(255,255,255,.25); }
        .clear-search { border: none; background: transparent; color: rgba(255,255,255,.4); cursor: pointer; font-size: 18px; }
        .filter-select { min-width: 140px; height: 45px; padding: 0 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,.09); background: #111116; color: #fff; outline: none; font-size: 12px; }
        .career-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 18px; }
        .career-card { padding: 22px; border-radius: 18px; border: 1px solid rgba(255,255,255,.08); background: linear-gradient(145deg, rgba(255,255,255,.065), rgba(255,255,255,.025)); transition: .25s ease; }
        .career-card:hover { transform: translateY(-3px); border-color: rgba(99,102,241,.25); box-shadow: 0 18px 45px rgba(0,0,0,.2); }
        .career-card-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
        .career-title { margin: 0; font-size: 16px; font-weight: 600; }
        .career-salary { margin-top: 15px; color: #fb923c; font-size: 12px; font-weight: 600; }
        .status-badge { display: inline-flex; align-items: center; justify-content: center; min-height: 25px; padding: 0 9px; border-radius: 999px; font-size: 9px; font-weight: 600; }
        .status-open { color: #10b981; background: rgba(16,185,129,.15); border: 1px solid rgba(16,185,129,.3); }
        .status-closed { color: rgba(255,255,255,.4); background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); }
        .card-badges { display: flex; gap: 7px; flex-wrap: wrap; margin-top: 15px; }
        .info-tag { padding: 6px 9px; border-radius: 7px; background: rgba(255,255,255,.045); border: 1px solid rgba(255,255,255,.07); color: rgba(255,255,255,.55); font-size: 9px; }
        .type-tag { background: rgba(251,146,60,0.1); border-color: rgba(251,146,60,0.2); color: #fb923c; }
        .card-actions { display: flex; gap: 8px; margin-top: 20px; padding-top: 17px; border-top: 1px solid rgba(255,255,255,.06); }
        .action-button, .edit-button, .delete-button { min-height: 36px; padding: 0 13px; border-radius: 8px; font-size: 10px; cursor: pointer; }
        .action-button { flex: 1; }
        .view-button { background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08); color: #fff; }
        .edit-button { background: rgba(99,102,241,.1); border: 1px solid rgba(99,102,241,.18); color: #a5b4fc; }
        .delete-button { background: rgba(239,68,68,.07); border: 1px solid rgba(239,68,68,.14); color: #f87171; }
        .empty-state { min-height: 280px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 40px; border-radius: 18px; border: 1px solid rgba(255,255,255,.07); background: rgba(255,255,255,.02); }
        .empty-icon { font-size: 38px; margin-bottom: 12px; }
        .empty-state h3 { margin: 0; font-size: 16px; }
        .empty-state p { margin: 7px 0 18px; color: rgba(255,255,255,.4); font-size: 11px; }
        .modal-overlay { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(0,0,0,.78); backdrop-filter: blur(10px); overflow-y: auto; }
        .form-modal, .view-modal { width: 100%; max-width: 700px; max-height: 92vh; overflow-y: auto; border-radius: 20px; border: 1px solid rgba(255,255,255,.11); background: linear-gradient(145deg, #111116, #09090d); box-shadow: 0 30px 100px rgba(0,0,0,.65); }
        .view-modal { max-width: 760px; }
        .modal-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; padding: 25px 28px; border-bottom: 1px solid rgba(255,255,255,.07); }
        .modal-header h2 { margin: 0; font-size: 20px; }
        .modal-header p { margin: 6px 0 0; color: rgba(255,255,255,.38); font-size: 11px; }
        .close-button { width: 35px; height: 35px; flex: 0 0 auto; border-radius: 9px; border: 1px solid rgba(255,255,255,.09); background: rgba(255,255,255,.04); color: #fff; font-size: 19px; cursor: pointer; }
        .career-form { padding: 25px 28px 28px; }
        .field { margin-bottom: 19px; }
        .field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .field label { display: block; margin-bottom: 8px; color: rgba(255,255,255,.72); font-size: 11px; font-weight: 500; }
        .form-input { width: 100%; border-radius: 9px; border: 1px solid rgba(255,255,255,.09); background: rgba(255,255,255,.035); color: #fff; outline: none; font-family: inherit; font-size: 11px; transition: .2s ease; height: 46px; padding: 0 12px; }
        .form-input:focus, .filter-select:focus { border-color: rgba(99,102,241,.65); box-shadow: 0 0 0 3px rgba(99,102,241,.08); }
        .form-input option { background: #111116; color: #fff; }
        .field small { display: block; margin-top: 6px; color: rgba(255,255,255,.27); font-size: 9px; }
        .featured-check { display: flex; align-items: flex-start; gap: 10px; padding: 13px; margin-top: 5px; border-radius: 10px; border: 1px solid rgba(251,146,60,.12); background: rgba(251,146,60,.045); cursor: pointer; }
        .featured-check input { margin-top: 2px; accent-color: #fb923c; }
        .featured-check span { display: flex; flex-direction: column; gap: 4px; }
        .featured-check strong { font-size: 11px; }
        .featured-check small { color: rgba(255,255,255,.35); font-size: 9px; }
        .form-actions, .view-actions { display: flex; justify-content: flex-end; gap: 9px; padding-top: 20px; margin-top: 20px; border-top: 1px solid rgba(255,255,255,.07); }
        .secondary-button { min-height: 40px; padding: 0 17px; border-radius: 9px; border: 1px solid rgba(255,255,255,.09); background: rgba(255,255,255,.04); color: #fff; font-size: 11px; cursor: pointer; }
        .view-status-row { display: flex; gap: 7px; margin-bottom: 12px; flex-wrap: wrap; }
        .view-meta { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 10px; padding: 20px 28px; border-bottom: 1px solid rgba(255,255,255,.06); }
        .meta-item { padding: 12px; border-radius: 9px; background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.06); }
        .meta-label { color: rgba(255,255,255,.3); font-size: 9px; }
        .meta-value { margin-top: 5px; color: rgba(255,255,255,.8); font-size: 10px; }
        .view-section { padding: 20px 28px 0; }
        .view-section-title { margin-bottom: 10px; font-size: 12px; font-weight: 600; }
        .view-actions { margin: 25px 28px 0; padding-bottom: 25px; }
        
        @media (max-width: 1100px) {
          .stats-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .career-grid { grid-template-columns: 1fr; }
        }
        
        @media (max-width: 900px) {
          .bench-page {
            max-width: 100%;
            margin-left: 0;
            margin-top: 82px;
            padding: 20px 22px 30px;
          }
        }
        
        @media (max-width: 650px) {
          .bench-page {
            padding: 15px 12px 20px;
            margin-top: 72px;
          }
          
          .page-header { flex-direction: column; align-items: stretch; }
          .primary-button { width: 100%; }
          .toolbar { flex-direction: column; }
          .filter-select { width: 100%; }
          .field-grid { grid-template-columns: 1fr; }
          .view-meta { grid-template-columns: 1fr 1fr; }
          .stats-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default BenchResourceAdmin;