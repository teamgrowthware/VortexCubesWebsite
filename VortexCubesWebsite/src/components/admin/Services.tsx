import React, { useEffect, useMemo, useState } from "react";
import { adminApi } from "../../lib/api";

type ServiceStatus = "Active" | "Inactive" | "Draft";
export type PricingType = "Fixed" | "Hourly" | "Custom";

interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  pricingType?: PricingType;
  features: string;
  deliverables: string;
  status: ServiceStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ServiceFormData {
  title: string;
  subtitle: string;
  description: string;
  price: string;
  pricingType: PricingType;
  features: string;
  deliverables: string;
}

const emptyForm: ServiceFormData = {
  title: "",
  subtitle: "",
  description: "",
  price: "",
  pricingType: "Fixed",
  features: "",
  deliverables: "",
};

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [formData, setFormData] = useState<ServiceFormData>(emptyForm);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | ServiceStatus>("All");
  const [pricingFilter, setPricingFilter] = useState<"All" | PricingType>("All");

  const [showForm, setShowForm] = useState(false);
  const [showView, setShowView] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  /*
   * LOAD DATA
   */
  useEffect(() => {
    adminApi
      .services()
      .then(setServices)
      .catch((error) => {
        console.error("Failed to load services:", error);
        alert(error instanceof Error ? error.message : "Failed to load services");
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
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /*
   * ADD SERVICE
   */
  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  /*
   * EDIT SERVICE
   */
  const openEditForm = (service: Service) => {
    setEditingId(service.id);

    setFormData({
      title: service.title,
      subtitle: service.subtitle || "",
      description: service.description,
      price: service.price,
      pricingType: service.pricingType || "Fixed",
      features: service.features,
      deliverables: service.deliverables,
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
      alert("Please enter Service Title.");
      return;
    }

    if (!formData.description.trim()) {
      alert("Please enter Service Description.");
      return;
    }

    if (!formData.price.trim()) {
      alert("Please enter Price.");
      return;
    }

    if (!formData.features.trim()) {
      alert("Please enter Features.");
      return;
    }

    if (!formData.deliverables.trim()) {
      alert("Please enter Deliverables.");
      return;
    }

    setIsSaving(true);

    const payload = {
      title: formData.title.trim(),
      subtitle: formData.subtitle.trim(),
      description: formData.description.trim(),
      price: formData.price.trim(),
      pricingType: formData.pricingType,
      features: formData.features.trim(),
      deliverables: formData.deliverables.trim(),
      status: "Active" as ServiceStatus,
      featured: false,
    };

    try {
      if (editingId) {
        const updated = await adminApi.updateService(editingId, payload);
        setServices((prev) =>
          prev.map((item) => (item.id === editingId ? updated : item))
        );
        alert("Service updated successfully!");
      } else {
        const created = await adminApi.createService(payload);
        setServices((prev) => [created, ...prev]);
        alert("Service created successfully!");
      }

      closeForm();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to save service.");
    } finally {
      setIsSaving(false);
    }
  };

  /*
   * DELETE
   */
  const deleteService = async (id: string) => {
    const service = services.find((item) => item.id === id);
    if (!service) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${service.title}"?`
    );

    if (!confirmed) return;

    try {
      await adminApi.deleteService(id);
      setServices((prev) => prev.filter((item) => item.id !== id));

      if (selectedService?.id === id) {
        setSelectedService(null);
        setShowView(false);
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to delete service.");
    }
  };

  /*
   * VIEW
   */
  const viewService = (service: Service) => {
    setSelectedService(service);
    setShowView(true);
  };

  /*
   * FILTER
   */
  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return services.filter((service) => {
      const matchesSearch =
        !query ||
        service.title.toLowerCase().includes(query) ||
        (service.subtitle && service.subtitle.toLowerCase().includes(query)) ||
        service.description.toLowerCase().includes(query) ||
        service.price.toLowerCase().includes(query) ||
        service.features.toLowerCase().includes(query) ||
        service.deliverables.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || service.status === statusFilter;

      const matchesPricing =
        pricingFilter === "All" ||
        (service.pricingType || "Fixed") === pricingFilter;

      return matchesSearch && matchesStatus && matchesPricing;
    });
  }, [services, search, statusFilter, pricingFilter]);

  /*
   * STATS
   */
  const stats = useMemo(
    () => ({
      total: services.length,
      active: services.filter((item) => item.status === "Active").length,
      draft: services.filter((item) => item.status === "Draft").length,
      featured: services.filter((item) => item.featured).length,
    }),
    [services]
  );

  return (
    <div className="services-page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h2 className="page-title">Services</h2>
          <p className="page-subtitle">Manage business offerings and scalable packages</p>
        </div>

        <button type="button" className="primary-button" onClick={openAddForm}>
          + Add Service
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        <StatCard title="Total Services" value={stats.total} icon="⚙️" />
        <StatCard title="Active Offerings" value={stats.active} icon="🟢" />
        <StatCard title="Drafts" value={stats.draft} icon="📝" />
        <StatCard title="Featured" value={stats.featured} icon="⭐" />
      </div>

      {/* SEARCH & FILTERS */}
      <div className="toolbar">
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search services..."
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
          value={pricingFilter}
          onChange={(e) => setPricingFilter(e.target.value as "All" | PricingType)}
        >
          <option value="All">All Pricing Types</option>
          <option value="Fixed">Fixed</option>
          <option value="Hourly">Hourly</option>
          <option value="Custom">Custom</option>
        </select>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "All" | ServiceStatus)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Draft">Draft</option>
        </select>
      </div>

      {/* SERVICES LIST */}
      {filteredServices.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⚙️</div>
          <h3>No services found</h3>
          <p>Create your first service offering.</p>
          <button type="button" className="primary-button" onClick={openAddForm}>
            + Add Service
          </button>
        </div>
      ) : (
        <div className="service-grid">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onView={viewService}
              onEdit={openEditForm}
              onDelete={deleteService}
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
                <h2>{editingId ? "Edit Service" : "Add Service"}</h2>
                <p>Configure your scalable service specification & layout</p>
              </div>

              <button type="button" className="close-button" onClick={closeForm}>
                ×
              </button>
            </div>

            <form className="service-form" onSubmit={handleSubmit}>
              {/* TITLE */}
              <div className="field">
                <label>Service Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Website & Application Development"
                  className="form-input"
                  required
                />
              </div>

              {/* SUBTITLE */}
              <div className="field">
                <label>Subtitle / Tagline</label>
                <input
                  type="text"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleChange}
                  placeholder="e.g. Custom scalable web applications"
                  className="form-input"
                />
              </div>

              {/* PRICING TYPE & PRICE */}
              <div className="field-grid">
                <div className="field">
                  <label>Pricing Type *</label>
                  <select
                    name="pricingType"
                    value={formData.pricingType}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="Fixed">Fixed</option>
                    <option value="Hourly">Hourly</option>
                    <option value="Custom">Custom</option>
                  </select>
                </div>

                <div className="field">
                  <label>Price / Rate Display *</label>
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="e.g. Starts at ₹49,999 / $50 hr"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="field">
                <label>Service Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Build custom scalable web applications, business systems and platforms optimized for top-tier performance..."
                  className="form-textarea"
                  rows={4}
                  required
                />
              </div>

              {/* FEATURES */}
              <div className="field">
                <label>Features *</label>
                <textarea
                  name="features"
                  value={formData.features}
                  onChange={handleChange}
                  placeholder={`Custom UI/UX Integration\nSecure Backend APIs\nResponsive Mobile Layout`}
                  className="form-textarea"
                  rows={4}
                  required
                />
                <small>Write each feature on a new line.</small>
              </div>

              {/* DELIVERABLES */}
              <div className="field">
                <label>Deliverables *</label>
                <textarea
                  name="deliverables"
                  value={formData.deliverables}
                  onChange={handleChange}
                  placeholder={`Source Code Repository\nDeployment Script & Guide\n3 Months Free Maintenance`}
                  className="form-textarea"
                  rows={3}
                  required
                />
                <small>Write each deliverable on a new line.</small>
              </div>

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
                    ? "Update Service"
                    : "Create Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {showView && selectedService && (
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
                  <StatusBadge status={selectedService.status} />
                  <span className="info-tag type-tag">
                    {selectedService.pricingType || "Fixed"}
                  </span>
                  {selectedService.featured && (
                    <span className="featured-badge">⭐ Featured</span>
                  )}
                </div>

                <h2>{selectedService.title}</h2>
                {selectedService.subtitle && (
                  <p>{selectedService.subtitle}</p>
                )}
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
                label="Pricing Type"
                value={selectedService.pricingType || "Fixed"}
              />
              <MetaItem label="Price" value={selectedService.price} />
              <MetaItem label="Status" value={selectedService.status} />
              <MetaItem
                label="Created"
                value={new Date(selectedService.createdAt).toLocaleDateString()}
              />
            </div>

            {/* DESCRIPTION */}
            <ViewSection title="Service Description">
              <p className="view-description">{selectedService.description}</p>
            </ViewSection>

            {/* FEATURES */}
            <ViewSection title="Key Features">
              <ListItems text={selectedService.features} />
            </ViewSection>

            {/* DELIVERABLES */}
            <ViewSection title="Deliverables">
              <ListItems text={selectedService.deliverables} />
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
                  openEditForm(selectedService);
                }}
              >
                Edit Service
              </button>

              <button
                type="button"
                className="delete-button"
                onClick={() => deleteService(selectedService.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STYLES */}
      <style>{`
        * { box-sizing: border-box; }
        
        .services-page {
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
        .service-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 18px; }
        .service-card { padding: 22px; border-radius: 18px; border: 1px solid rgba(255,255,255,.08); background: linear-gradient(145deg, rgba(255,255,255,.065), rgba(255,255,255,.025)); transition: .25s ease; }
        .service-card:hover { transform: translateY(-3px); border-color: rgba(99,102,241,.25); box-shadow: 0 18px 45px rgba(0,0,0,.2); }
        .service-card-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
        .service-title { margin: 0; font-size: 16px; font-weight: 600; }
        .service-description { margin: 17px 0 0; color: rgba(255,255,255,.43); font-size: 11px; line-height: 1.7; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .service-price { margin-top: 15px; color: #a5b4fc; font-size: 11px; font-weight: 600; }
        .status-badge { display: inline-flex; align-items: center; justify-content: center; min-height: 25px; padding: 0 9px; border-radius: 999px; font-size: 9px; }
        .status-active { color: #4ade80; background: rgba(74,222,128,.08); border: 1px solid rgba(74,222,128,.14); }
        .status-inactive { color: #f87171; background: rgba(239,68,68,.08); border: 1px solid rgba(239,68,68,.14); }
        .status-draft { color: #facc15; background: rgba(250,204,21,.08); border: 1px solid rgba(250,204,21,.14); }
        .featured-badge { display: inline-flex; align-items: center; min-height: 25px; padding: 0 9px; border-radius: 999px; background: rgba(236,72,153,.08); border: 1px solid rgba(236,72,153,.15); color: #f472b6; font-size: 9px; }
        .card-badges { display: flex; gap: 7px; flex-wrap: wrap; margin-top: 15px; }
        .info-tag { padding: 6px 9px; border-radius: 7px; background: rgba(255,255,255,.045); border: 1px solid rgba(255,255,255,.07); color: rgba(255,255,255,.55); font-size: 9px; }
        .type-tag { background: rgba(99,102,241,.1); border-color: rgba(99,102,241,.2); color: #a5b4fc; }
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
        .service-form { padding: 25px 28px 28px; }
        .field { margin-bottom: 19px; }
        .field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .field label { display: block; margin-bottom: 8px; color: rgba(255,255,255,.72); font-size: 11px; font-weight: 500; }
        .form-input, .form-textarea { width: 100%; border-radius: 9px; border: 1px solid rgba(255,255,255,.09); background: rgba(255,255,255,.035); color: #fff; outline: none; font-family: inherit; font-size: 11px; transition: .2s ease; }
        .form-input { height: 46px; padding: 0 12px; }
        .form-textarea { padding: 12px; resize: vertical; line-height: 1.6; }
        .form-input:focus, .form-textarea:focus, .filter-select:focus { border-color: rgba(99,102,241,.65); box-shadow: 0 0 0 3px rgba(99,102,241,.08); }
        .form-input::placeholder, .form-textarea::placeholder { color: rgba(255,255,255,.23); }
        .form-input option { background: #111116; color: #fff; }
        .field small { display: block; margin-top: 6px; color: rgba(255,255,255,.27); font-size: 9px; }
        .form-actions, .view-actions { display: flex; justify-content: flex-end; gap: 9px; padding-top: 20px; margin-top: 20px; border-top: 1px solid rgba(255,255,255,.07); }
        .secondary-button { min-height: 40px; padding: 0 17px; border-radius: 9px; border: 1px solid rgba(255,255,255,.09); background: rgba(255,255,255,.04); color: #fff; font-size: 11px; cursor: pointer; }
        .view-status-row { display: flex; gap: 7px; margin-bottom: 12px; flex-wrap: wrap; }
        .view-meta { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 10px; padding: 20px 28px; border-bottom: 1px solid rgba(255,255,255,.06); }
        .meta-item { padding: 12px; border-radius: 9px; background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.06); }
        .meta-label { color: rgba(255,255,255,.3); font-size: 9px; }
        .meta-value { margin-top: 5px; color: rgba(255,255,255,.8); font-size: 10px; }
        .view-section { padding: 20px 28px 0; }
        .view-section-title { margin-bottom: 10px; font-size: 12px; font-weight: 600; }
        .view-description { margin: 0; color: rgba(255,255,255,.48); font-size: 11px; line-height: 1.75; white-space: pre-line; }
        .view-list { display: flex; flex-direction: column; gap: 7px; margin: 0; padding: 0; list-style: none; }
        .view-list li { position: relative; padding-left: 15px; color: rgba(255,255,255,.48); font-size: 11px; line-height: 1.6; }
        .view-list li::before { content: ""; position: absolute; left: 0; top: 7px; width: 5px; height: 5px; border-radius: 50%; background: #6366f1; }
        .view-actions { margin: 25px 28px 0; padding-bottom: 25px; }

        @media (max-width: 1100px) {
          .stats-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .service-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 900px) {
          .services-page {
            max-width: 100%;
            margin-left: 0;
            margin-top: 82px;
            padding: 20px 22px 30px;
          }
        }

        @media (max-width: 650px) {
          .services-page {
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

const StatCard: React.FC<{ title: string; value: number; icon: string }> = ({ title, value, icon }) => (
  <div className="stat-card">
    <div className="stat-top">
      <span className="stat-title">{title}</span>
      <span className="stat-icon">{icon}</span>
    </div>
    <div className="stat-value">{value}</div>
  </div>
);

interface ServiceCardProps {
  service: Service;
  onView: (service: Service) => void;
  onEdit: (service: Service) => void;
  onDelete: (id: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onView, onEdit, onDelete }) => (
  <div className="service-card">
    <div className="service-card-header">
      <div>
        <h3 className="service-title">{service.title}</h3>
      </div>
      <StatusBadge status={service.status} />
    </div>

    {service.featured && (
      <div style={{ marginTop: "10px" }}>
        <span className="featured-badge">⭐ Featured</span>
      </div>
    )}

    <div className="card-badges">
      <span className="info-tag type-tag">⚙️ {service.pricingType || "Fixed"}</span>
      <span className="info-tag">💰 {service.price}</span>
      <span className="info-tag">📋 Features</span>
    </div>

    <p className="service-description">{service.description}</p>
    <div className="service-price">Price: {service.price}</div>

    <div className="card-actions">
      <button type="button" className="action-button view-button" onClick={() => onView(service)}>View</button>
      <button type="button" className="edit-button" onClick={() => onEdit(service)}>Edit</button>
      <button type="button" className="delete-button" onClick={() => onDelete(service.id)}>Delete</button>
    </div>
  </div>
);

const StatusBadge: React.FC<{ status: ServiceStatus }> = ({ status }) => {
  const className =
    status === "Active" ? "status-active" : status === "Inactive" ? "status-inactive" : "status-draft";
  return <span className={`status-badge ${className}`}>{status}</span>;
};

const ViewSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="view-section">
    <div className="view-section-title">{title}</div>
    {children}
  </div>
);

const ListItems: React.FC<{ text: string }> = ({ text }) => {
  const items = (text || "").split("\n").map((item) => item.trim()).filter(Boolean);
  if (!items.length) return <p className="view-description">No info added.</p>;
  return (
    <ul className="view-list">
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
};

const MetaItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="meta-item">
    <div className="meta-label">{label}</div>
    <div className="meta-value">{value}</div>
  </div>
);

export default Services;