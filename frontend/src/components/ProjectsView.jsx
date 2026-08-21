import React, { useState } from 'react';
import Modal from './Modal';

const ProjectsView = ({ projects, customers, onAdd, onUpdate, onDelete, currentRole }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const isEmployeeRole = currentRole === 'EMPLOYEE';
  const isAdminRole = currentRole === 'ADMIN';

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    customerName: customers.length > 0 ? customers[0].name : 'Acme Corp',
    budget: 50000,
    status: 'In Progress',
    startDate: '2026-01-10',
    endDate: '2026-10-30',
  });

  const handleOpenModal = (project = null) => {
    if (isEmployeeRole) return;
    if (project) {
      setEditingProject(project);
      setFormData(project);
    } else {
      setEditingProject(null);
      setFormData({
        title: '',
        description: '',
        customerName: customers.length > 0 ? customers[0].name : 'Acme Corp',
        budget: 50000,
        status: 'In Progress',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '2026-12-31',
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProject) {
      onUpdate(editingProject.id, formData);
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const filteredProjects = projects.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="view-container">
      <div className="content-card">
        <div className="card-header-bar">
          <div>
            <h3>Projects & Portfolio ({filteredProjects.length})</h3>
            {isEmployeeRole && (
              <span style={{ fontSize: '0.75rem', color: '#60a5fa' }}>🔒 Portfolio view for Employee role</span>
            )}
          </div>
          <div className="action-bar">
            <div className="search-wrapper">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {!isEmployeeRole && (
              <button className="btn-primary btn-add-project" onClick={() => handleOpenModal()}>
                <i className="fa-solid fa-folder-plus"></i> New Project
              </button>
            )}
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Project Title & Scope</th>
                <th>Client / Customer</th>
                <th>Budget</th>
                <th>Timeline</th>
                <th>Status</th>
                {!isEmployeeRole && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => (
                <tr key={project.id}>
                  <td style={{ fontWeight: '600', color: '#fff' }}>
                    {project.title}
                    <div style={{ fontSize: '0.75rem', color: '#9ca3af', maxWidth: '320px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {project.description}
                    </div>
                  </td>
                  <td style={{ color: '#60a5fa' }}>{project.customerName}</td>
                  <td style={{ fontWeight: '600', color: '#34d399' }}>
                    ${(project.budget || 0).toLocaleString()}
                  </td>
                  <td style={{ fontSize: '0.82rem', color: '#9ca3af' }}>
                    {project.startDate} → {project.endDate}
                  </td>
                  <td>
                    <span className={`badge badge-${project.status.toLowerCase().replace(' ', '-')}`}>
                      {project.status}
                    </span>
                  </td>
                  {!isEmployeeRole && (
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon btn-icon-edit" title="Edit Project" onClick={() => handleOpenModal(project)}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                        {isAdminRole && (
                          <button className="btn-icon btn-icon-delete" title="Delete Project (Admin Only)" onClick={() => onDelete(project.id)}>
                            <i className="fa-solid fa-trash-can"></i>
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? 'Edit Project Details' : 'Create New Project'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Project Title</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Customer / Client</label>
            <select
              className="form-control"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
            >
              {customers.map(c => (
                <option key={c.id} value={c.name}>{c.name} ({c.company})</option>
              ))}
              {customers.length === 0 && <option value="Acme Corp">Acme Corp</option>}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Budget ($)</label>
              <input
                type="number"
                className="form-control"
                required
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) })}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                className="form-control"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Description & Scope</label>
            <textarea
              className="form-control"
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            ></textarea>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary btn-cancel" onClick={() => setIsModalOpen(false)}>
              <i className="fa-solid fa-xmark me-1"></i> Cancel
            </button>
            <button type="submit" className="btn-primary btn-submit-project">
              <i className={editingProject ? "fa-solid fa-floppy-disk me-1" : "fa-solid fa-wand-magic-sparkles me-1"}></i>
              {editingProject ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectsView;
