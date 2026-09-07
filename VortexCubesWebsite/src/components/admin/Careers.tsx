import React, { useEffect, useMemo, useState } from "react";
import { adminApi } from "../../lib/api";

type JobStatus = "Open" | "Closed" | "Draft";
export type JobType = "Full Time" | "Remote" | "Contract";

interface Career {
  id: string;
  title: string;
  description: string;
  salary: string;
  requirement: string;
  qualification: string;
  jobType?: JobType;
  status: JobStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CareerFormData {
  title: string;
  description: string;
  salary: string;
  requirement: string;
  qualification: string;
  jobType: JobType;
  status: JobStatus;
  featured: boolean;
}

const emptyForm: CareerFormData = {
  title: "",
  description: "",
  salary: "",
  requirement: "",
  qualification: "",
  jobType: "Full Time",
  status: "Open",
  featured: false,
};

const Careers: React.FC = () => {
  const [careers, setCareers] = useState<Career[]>([]);
  const [formData, setFormData] = useState<CareerFormData>(emptyForm);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | JobStatus>("All");
  const [jobTypeFilter, setJobTypeFilter] = useState<"All" | JobType>("All");

  const [showForm, setShowForm] = useState(false);
  const [showView, setShowView] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  /*
   * LOAD DATA
   */
  useEffect(() => {
    adminApi
      .careers()
      .then(setCareers)
      .catch((error) => {
        console.error("Failed to load careers:", error);
        alert(error instanceof Error ? error.message : "Failed to load careers");
      });
  }, []);

  /*
   * FORM CHANGE
   */
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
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
      [name]: value,
    }));
  };

  /*
   * ADD HIRING
   */
  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  /*
   * EDIT HIRING
   */
  const openEditForm = (career: Career) => {
    setEditingId(career.id);

    setFormData({
      title: career.title,
      description: career.description,
      salary: career.salary,
      requirement: career.requirement,
      qualification: career.qualification,
      jobType: career.jobType || "Full Time",
      status: career.status,
      featured: career.featured,
    });

    setShowForm(true);
  };

  /*
   * CLOSE FORM
   */
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  /*
   * CREATE / UPDATE
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter Job Title.");
      return;
    }

    if (!formData.description.trim()) {
      alert("Please enter Job Description.");
      return;
    }

    if (!formData.salary.trim()) {
      alert("Please enter Salary.");
      return;
    }

    if (!formData.requirement.trim()) {
      alert("Please enter Requirement.");
      return;
    }

    if (!formData.qualification.trim()) {
      alert("Please enter Qualification.");
      return;
    }

    setIsSaving(true);

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      salary: formData.salary.trim(),
      requirement: formData.requirement.trim(),
      qualification: formData.qualification.trim(),
      jobType: formData.jobType,
      status: formData.status,
      featured: formData.featured,
    };

    try {
      if (editingId) {
        const updated = await adminApi.updateCareer(editingId, payload);
        setCareers((prev) =>
          prev.map((career) => (career.id === editingId ? updated : career))
        );
        alert("Hiring updated successfully!");
      } else {
        const created = await adminApi.createCareer(payload);
        setCareers((prev) => [created, ...prev]);
        alert("Hiring created successfully!");
      }

      closeForm();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to save hiring.");
    } finally {
      setIsSaving(false);
    }
  };

  /*
   * DELETE
   */
  const deleteCareer = async (id: string) => {
    const career = careers.find((item) => item.id === id);
    if (!career) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${career.title}"?`
    );

    if (!confirmed) return;

    try {
      await adminApi.deleteCareer(id);
      setCareers((prev) => prev.filter((career) => career.id !== id));

      if (selectedCareer?.id === id) {
        setSelectedCareer(null);
        setShowView(false);
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to delete hiring.");
    }
  };

  /*
   * VIEW
   */
  const viewCareer = (career: Career) => {
    setSelectedCareer(career);
    setShowView(true);
  };

  /*
   * FILTER
   */
  const filteredCareers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return careers.filter((career) => {
      const matchesSearch =
        !query ||
        career.title.toLowerCase().includes(query) ||
        career.description.toLowerCase().includes(query) ||
        career.salary.toLowerCase().includes(query) ||
        career.requirement.toLowerCase().includes(query) ||
        career.qualification.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || career.status === statusFilter;

      const matchesJobType =
        jobTypeFilter === "All" ||
        (career.jobType || "Full Time") === jobTypeFilter;

      return matchesSearch && matchesStatus && matchesJobType;
    });
  }, [careers, search, statusFilter, jobTypeFilter]);

  /*
   * STATS
   */
  const stats = useMemo(
    () => ({
      total: careers.length,
      open: careers.filter((career) => career.status === "Open").length,
      draft: careers.filter((career) => career.status === "Draft").length,
      featured: careers.filter((career) => career.featured).length,
    }),
    [careers]
  );

  return (
    <div className="careers-page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h2 className="page-title">Careers</h2>
          <p className="page-subtitle">Manage hiring and job openings</p>
        </div>

        <button type="button" className="primary-button" onClick={openAddForm}>
          + Add Hiring
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        <StatCard title="Total Jobs" value={stats.total} icon="💼" />
        <StatCard title="Open Positions" value={stats.open} icon="🟢" />
        <StatCard title="Drafts" value={stats.draft} icon="📝" />
        <StatCard title="Featured" value={stats.featured} icon="⭐" />
      </div>

      {/* SEARCH & FILTERS */}
      <div className="toolbar">
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search jobs..."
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
          value={jobTypeFilter}
          onChange={(e) => setJobTypeFilter(e.target.value as "All" | JobType)}
        >
          <option value="All">All Types</option>
          <option value="Full Time">Full Time</option>
          <option value="Remote">Remote</option>
          <option value="Contract">Contract</option>
        </select>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "All" | JobStatus)}
        >
          <option value="All">All Status</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
          <option value="Draft">Draft</option>
        </select>
      </div>

      {/* CAREERS */}
      {filteredCareers.length === 0 ? (
        <div className="empty-state">
          <h3>No careers found</h3>
          <p>Create your first hiring position.</p>
          <button type="button" className="primary-button" onClick={openAddForm}>
            + Add Hiring
          </button>
        </div>
      ) : (
        <div className="career-grid">
          {filteredCareers.map((career) => (
            <CareerCard
              key={career.id}
              career={career}
              onView={viewCareer}
              onEdit={openEditForm}
              onDelete={deleteCareer}
            />
          ))}
        </div>
      )}

      {/* ADD / EDIT MODAL */}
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
                <h2>{editingId ? "Edit Hiring" : "Add Hiring"}</h2>
                <p>Add job opening details</p>
              </div>

              <button type="button" className="close-button" onClick={closeForm}>
                ×
              </button>
            </div>

            <form className="career-form" onSubmit={handleSubmit}>
              {/* JOB TITLE */}
              <div className="field">
                <label>Job Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Frontend Developer"
                  className="form-input"
                  required
                />
              </div>

              {/* JOB TYPE & STATUS (DUAL COLUMN) */}
              <div className="field-grid">
                <div className="field">
                  <label>Job Type *</label>
                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="Full Time">Full Time</option>
                    <option value="Remote">Remote</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                <div className="field">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="Open">Open</option>
                    <option value="Closed">Closed</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* SALARY */}
              <div className="field">
                <label>Salary *</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="e.g. ₹4 LPA - ₹8 LPA"
                  className="form-input"
                  required
                />
              </div>

              {/* JOB DESCRIPTION */}
              <div className="field">
                <label>Job Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter complete job description..."
                  className="form-textarea"
                  rows={4}
                  required
                />
              </div>

              {/* REQUIREMENT */}
              <div className="field">
                <label>Requirement *</label>
                <textarea
                  name="requirement"
                  value={formData.requirement}
                  onChange={handleChange}
                  placeholder={`Strong React.js knowledge\nGood JavaScript knowledge\nREST API understanding\nGit/GitHub knowledge`}
                  className="form-textarea"
                  rows={5}
                  required
                />
                <small>Write each requirement on a new line.</small>
              </div>

              {/* QUALIFICATION */}
              <div className="field">
                <label>Qualification *</label>
                <textarea
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  placeholder="e.g. B.Tech / B.E. / BCA / MCA in Computer Science or related field"
                  className="form-textarea"
                  rows={3}
                  required
                />
              </div>

              {/* FEATURED */}
              <label className="featured-check">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                />
                <span>
                  <strong>Featured Hiring</strong>
                  <small>Highlight this job on the careers page.</small>
                </span>
              </label>

              {/* ACTIONS */}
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
                    ? "Update Hiring"
                    : "Create Hiring"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {showView && selectedCareer && (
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
                  <StatusBadge status={selectedCareer.status} />
                  <span className="info-tag type-tag">
                    {selectedCareer.jobType || "Full Time"}
                  </span>
                  {selectedCareer.featured && (
                    <span className="featured-badge">Featured</span>
                  )}
                </div>

                <h2>{selectedCareer.title}</h2>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowView(false)}
              >
                ×
              </button>
            </div>

            {/* METADATA */}
            <div className="view-meta">
              <MetaItem
                label="Job Type"
                value={selectedCareer.jobType || "Full Time"}
              />
              <MetaItem label="Salary" value={selectedCareer.salary} />
              <MetaItem label="Status" value={selectedCareer.status} />
              <MetaItem
                label="Created"
                value={new Date(selectedCareer.createdAt).toLocaleDateString()}
              />
            </div>

            {/* DESCRIPTION */}
            <ViewSection title="Job Description">
              <p className="view-description">{selectedCareer.description}</p>
            </ViewSection>

            {/* REQUIREMENT */}
            <ViewSection title="Requirement">
              <ListItems text={selectedCareer.requirement} />
            </ViewSection>

            {/* QUALIFICATION */}
            <ViewSection title="Qualification">
              <p className="view-description">{selectedCareer.qualification}</p>
            </ViewSection>

            {/* ACTIONS */}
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
                  openEditForm(selectedCareer);
                }}
              >
                Edit Hiring
              </button>

              <button
                type="button"
                className="delete-button"
                onClick={() => deleteCareer(selectedCareer.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        * {
          box-sizing: border-box;
        }

        .careers-page {
          width: 100%;
          min-width: 0;
          max-width: calc(100% - 255px);
          margin-left: 255px;
          margin-top: 82px;
          padding: 30px 30px 40px;
          color: #fff;
          min-height: calc(100vh - 82px);
        }

        .page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 25px;
          flex-wrap: wrap;
        }

        .page-title {
          margin: 0;
          font-size: 25px;
          font-weight: 600;
        }

        .page-subtitle {
          margin: 6px 0 0;
          color: rgba(255,255,255,.4);
          font-size: 12px;
        }

        .primary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 42px;
          padding: 0 17px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #2563eb, #6366f1);
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: .2s ease;
          box-shadow: 0 8px 25px rgba(37,99,235,.2);
        }

        .primary-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(37,99,235,.3);
        }

        .primary-button:disabled {
          opacity: .5;
          cursor: not-allowed;
          transform: none;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0,1fr));
          gap: 15px;
          margin-bottom: 22px;
        }

        .stat-card {
          padding: 18px;
          border-radius: 15px;
          border: 1px solid rgba(255,255,255,.08);
          background: linear-gradient(145deg, rgba(255,255,255,.065), rgba(255,255,255,.025));
        }

        .stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .stat-title {
          color: rgba(255,255,255,.42);
          font-size: 11px;
        }

        .stat-icon {
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          background: rgba(99,102,241,.1);
        }

        .stat-value {
          margin-top: 12px;
          font-size: 24px;
          font-weight: 600;
        }

        .toolbar {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 220px;
          height: 45px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 13px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,.09);
          background: rgba(255,255,255,.035);
        }

        .search-box input {
          width: 100%;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #fff;
          font-size: 12px;
        }

        .search-box input::placeholder {
          color: rgba(255,255,255,.25);
        }

        .clear-search {
          border: none;
          background: transparent;
          color: rgba(255,255,255,.4);
          cursor: pointer;
          font-size: 18px;
        }

        .filter-select {
          min-width: 140px;
          height: 45px;
          padding: 0 12px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,.09);
          background: #111116;
          color: #fff;
          outline: none;
          font-size: 12px;
        }

        .career-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0,1fr));
          gap: 18px;
        }

        .career-card {
          padding: 22px;
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,.08);
          background: linear-gradient(145deg, rgba(255,255,255,.065), rgba(255,255,255,.025));
          transition: .25s ease;
        }

        .career-card:hover {
          transform: translateY(-3px);
          border-color: rgba(99,102,241,.25);
          box-shadow: 0 18px 45px rgba(0,0,0,.2);
        }

        .career-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .career-title {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
        }

        .career-description {
          margin: 17px 0 0;
          color: rgba(255,255,255,.43);
          font-size: 11px;
          line-height: 1.7;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .career-salary {
          margin-top: 15px;
          color: #a5b4fc;
          font-size: 11px;
          font-weight: 600;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 25px;
          padding: 0 9px;
          border-radius: 999px;
          font-size: 9px;
        }

        .status-open {
          color: #4ade80;
          background: rgba(74,222,128,.08);
          border: 1px solid rgba(74,222,128,.14);
        }

        .status-closed {
          color: #f87171;
          background: rgba(239,68,68,.08);
          border: 1px solid rgba(239,68,68,.14);
        }

        .status-draft {
          color: #facc15;
          background: rgba(250,204,21,.08);
          border: 1px solid rgba(250,204,21,.14);
        }

        .featured-badge {
          display: inline-flex;
          align-items: center;
          min-height: 25px;
          padding: 0 9px;
          border-radius: 999px;
          background: rgba(236,72,153,.08);
          border: 1px solid rgba(236,72,153,.15);
          color: #f472b6;
          font-size: 9px;
        }

        .card-badges {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
          margin-top: 15px;
        }

        .info-tag {
          padding: 6px 9px;
          border-radius: 7px;
          background: rgba(255,255,255,.045);
          border: 1px solid rgba(255,255,255,.07);
          color: rgba(255,255,255,.55);
          font-size: 9px;
        }

        .type-tag {
          background: rgba(99,102,241,.1);
          border-color: rgba(99,102,241,.2);
          color: #a5b4fc;
        }

        .card-actions {
          display: flex;
          gap: 8px;
          margin-top: 20px;
          padding-top: 17px;
          border-top: 1px solid rgba(255,255,255,.06);
        }

        .action-button,
        .edit-button,
        .delete-button {
          min-height: 36px;
          padding: 0 13px;
          border-radius: 8px;
          font-size: 10px;
          cursor: pointer;
        }

        .action-button {
          flex: 1;
        }

        .view-button {
          background: rgba(255,255,255,.05);
          border: 1px solid rgba(255,255,255,.08);
          color: #fff;
        }

        .edit-button {
          background: rgba(99,102,241,.1);
          border: 1px solid rgba(99,102,241,.18);
          color: #a5b4fc;
        }

        .delete-button {
          background: rgba(239,68,68,.07);
          border: 1px solid rgba(239,68,68,.14);
          color: #f87171;
        }

        .empty-state {
          min-height: 280px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px;
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,.07);
          background: rgba(255,255,255,.02);
        }

        .empty-icon {
          font-size: 38px;
          margin-bottom: 12px;
        }

        .empty-state h3 {
          margin: 0;
          font-size: 16px;
        }

        .empty-state p {
          margin: 7px 0 18px;
          color: rgba(255,255,255,.4);
          font-size: 11px;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(0,0,0,.78);
          backdrop-filter: blur(10px);
          overflow-y: auto;
        }

        .form-modal,
        .view-modal {
          width: 100%;
          max-width: 700px;
          max-height: 92vh;
          overflow-y: auto;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,.11);
          background: linear-gradient(145deg, #111116, #09090d);
          box-shadow: 0 30px 100px rgba(0,0,0,.65);
        }

        .view-modal {
          max-width: 760px;
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          padding: 25px 28px;
          border-bottom: 1px solid rgba(255,255,255,.07);
        }

        .modal-header h2 {
          margin: 0;
          font-size: 20px;
        }

        .modal-header p {
          margin: 6px 0 0;
          color: rgba(255,255,255,.38);
          font-size: 11px;
        }

        .close-button {
          width: 35px;
          height: 35px;
          flex: 0 0 auto;
          border-radius: 9px;
          border: 1px solid rgba(255,255,255,.09);
          background: rgba(255,255,255,.04);
          color: #fff;
          font-size: 19px;
          cursor: pointer;
        }

        .career-form {
          padding: 25px 28px 28px;
        }

        .field {
          margin-bottom: 19px;
        }

        .field-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .field label {
          display: block;
          margin-bottom: 8px;
          color: rgba(255,255,255,.72);
          font-size: 11px;
          font-weight: 500;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          border-radius: 9px;
          border: 1px solid rgba(255,255,255,.09);
          background: rgba(255,255,255,.035);
          color: #fff;
          outline: none;
          font-family: inherit;
          font-size: 11px;
          transition: .2s ease;
        }

        .form-input {
          height: 46px;
          padding: 0 12px;
        }

        .form-textarea {
          padding: 12px;
          resize: vertical;
          line-height: 1.6;
        }

        .form-input:focus,
        .form-textarea:focus,
        .filter-select:focus {
          border-color: rgba(99,102,241,.65);
          box-shadow: 0 0 0 3px rgba(99,102,241,.08);
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: rgba(255,255,255,.23);
        }

        .form-input option {
          background: #111116;
          color: #fff;
        }

        .field small {
          display: block;
          margin-top: 6px;
          color: rgba(255,255,255,.27);
          font-size: 9px;
        }

        .featured-check {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 13px;
          margin-top: 5px;
          border-radius: 10px;
          border: 1px solid rgba(236,72,153,.12);
          background: rgba(236,72,153,.045);
          cursor: pointer;
        }

        .featured-check input {
          margin-top: 2px;
          accent-color: #ec4899;
        }

        .featured-check span {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .featured-check strong {
          font-size: 11px;
        }

        .featured-check small {
          color: rgba(255,255,255,.35);
          font-size: 9px;
        }

        .form-actions,
        .view-actions {
          display: flex;
          justify-content: flex-end;
          gap: 9px;
          padding-top: 20px;
          margin-top: 20px;
          border-top: 1px solid rgba(255,255,255,.07);
        }

        .secondary-button {
          min-height: 40px;
          padding: 0 17px;
          border-radius: 9px;
          border: 1px solid rgba(255,255,255,.09);
          background: rgba(255,255,255,.04);
          color: #fff;
          font-size: 11px;
          cursor: pointer;
        }

        .view-status-row {
          display: flex;
          gap: 7px;
          margin-bottom: 12px;
          flex-wrap: wrap;
        }

        .view-meta {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 10px;
          padding: 20px 28px;
          border-bottom: 1px solid rgba(255,255,255,.06);
        }

        .meta-item {
          padding: 12px;
          border-radius: 9px;
          background: rgba(255,255,255,.035);
          border: 1px solid rgba(255,255,255,.06);
        }

        .meta-label {
          color: rgba(255,255,255,.3);
          font-size: 9px;
        }

        .meta-value {
          margin-top: 5px;
          color: rgba(255,255,255,.8);
          font-size: 10px;
        }

        .view-section {
          padding: 20px 28px 0;
        }

        .view-section-title {
          margin-bottom: 10px;
          font-size: 12px;
          font-weight: 600;
        }

        .view-description {
          margin: 0;
          color: rgba(255,255,255,.48);
          font-size: 11px;
          line-height: 1.75;
          white-space: pre-line;
        }

        .view-list {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .view-list li {
          position: relative;
          padding-left: 15px;
          color: rgba(255,255,255,.48);
          font-size: 11px;
          line-height: 1.6;
        }

        .view-list li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 7px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #6366f1;
        }

        .view-actions {
          margin: 25px 28px 0;
          padding-bottom: 25px;
        }

        @media (max-width: 1100px) {
          .stats-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }
          .career-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 900px) {
          .careers-page {
            max-width: 100%;
            margin-left: 0;
            margin-top: 82px;
            padding: 20px 22px 30px;
          }
        }

        @media (max-width: 650px) {
          .careers-page {
            padding: 15px 12px 20px;
            margin-top: 72px;
          }

          .page-header {
            flex-direction: column;
            align-items: stretch;
          }
          .primary-button {
            width: 100%;
          }
          .toolbar {
            flex-direction: column;
          }
          .filter-select {
            width: 100%;
          }
          .field-grid {
            grid-template-columns: 1fr;
          }
          .view-meta {
            grid-template-columns: 1fr 1fr;
          }
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

/*
 * STAT CARD
 */
interface StatCardProps {
  title: string;
  value: number;
  icon: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-title">{title}</span>
        <span className="stat-icon">{icon}</span>
      </div>
      <div className="stat-value">{value}</div>
    </div>
  );
};

/*
 * CAREER CARD
 */
interface CareerCardProps {
  career: Career;
  onView: (career: Career) => void;
  onEdit: (career: Career) => void;
  onDelete: (id: string) => void;
}

const CareerCard: React.FC<CareerCardProps> = ({
  career,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="career-card">
      <div className="career-card-header">
        <div>
          <h3 className="career-title">{career.title}</h3>
        </div>
        <StatusBadge status={career.status} />
      </div>

      {career.featured && (
        <div style={{ marginTop: "10px" }}>
          <span className="featured-badge">Featured</span>
        </div>
      )}

      <div className="card-badges">
        <span className="info-tag type-tag">
           {career.jobType || "Full Time"}
        </span>
        <span className="info-tag"> {career.salary}</span>
        <span className="info-tag"> Qualification</span>
      </div>

      <p className="career-description">{career.description}</p>
      <div className="career-salary">Salary: {career.salary}</div>

      <div className="card-actions">
        <button
          type="button"
          className="action-button view-button"
          onClick={() => onView(career)}
        >
          View
        </button>

        <button
          type="button"
          className="edit-button"
          onClick={() => onEdit(career)}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(career.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

/*
 * STATUS BADGE
 */
const StatusBadge: React.FC<{ status: JobStatus }> = ({ status }) => {
  const className =
    status === "Open"
      ? "status-open"
      : status === "Closed"
      ? "status-closed"
      : "status-draft";

  return <span className={`status-badge ${className}`}>{status}</span>;
};

/*
 * VIEW SECTION
 */
interface ViewSectionProps {
  title: string;
  children: React.ReactNode;
}

const ViewSection: React.FC<ViewSectionProps> = ({ title, children }) => {
  return (
    <div className="view-section">
      <div className="view-section-title">{title}</div>
      {children}
    </div>
  );
};

/*
 * REQUIREMENT LIST
 */
const ListItems: React.FC<{ text: string }> = ({ text }) => {
  const items = text
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!items.length) {
    return <p className="view-description">No information added.</p>;
  }

  return (
    <ul className="view-list">
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
};

/*
 * META ITEM
 */
const MetaItem: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => {
  return (
    <div className="meta-item">
      <div className="meta-label">{label}</div>
      <div className="meta-value">{value}</div>
    </div>
  );
};

export default Careers;