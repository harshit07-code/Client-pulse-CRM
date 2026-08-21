import React, { useState } from 'react';
import Modal from './Modal';

const LeadsView = ({ leads, onAdd, onUpdate, onConvert, onDelete, currentRole }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);

  const isAdminRole = currentRole === 'ADMIN';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    source: 'Website',
    status: 'New',
    estimatedValue: 10000,
  });

  const handleOpenModal = (lead = null) => {
    if (lead) {
      setEditingLead(lead);
      setFormData(lead);
    } else {
      setEditingLead(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        source: 'Website',
        status: 'New',
        estimatedValue: 10000,
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingLead) {
      onUpdate(editingLead.id, formData);
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const filteredLeads = leads.filter(l =>
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.source.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="view-container">
      <div className="content-card">
        <div className="card-header-bar">
          <h3>Lead Management ({filteredLeads.length})</h3>
          <div className="action-bar">
            <div className="search-wrapper">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search leads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn-primary" onClick={() => handleOpenModal()}>
              <i className="fa-solid fa-plus"></i> Add Lead
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Lead Name</th>
                <th>Company</th>
                <th>Source</th>
                <th>Est. Value</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td style={{ fontWeight: '600', color: '#fff' }}>
                    {lead.name}
                    <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{lead.email}</div>
                  </td>
                  <td>{lead.company}</td>
                  <td>
                    <span style={{ fontSize: '0.85rem', color: '#60a5fa' }}>{lead.source}</span>
                  </td>
                  <td style={{ fontWeight: '600', color: '#34d399' }}>
                    ${(lead.estimatedValue || 0).toLocaleString()}
                  </td>
                  <td>
                    <span className={`badge badge-${lead.status.toLowerCase().replace(' ', '-')}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {lead.status !== 'Converted' && (
                        <button
                          className="btn-success btn-sm"
                          title="Convert to Customer"
                          onClick={() => onConvert(lead.id)}
                        >
                          <i className="fa-solid fa-user-check me-1"></i> Convert
                        </button>
                      )}
                      <button className="btn-icon btn-icon-edit" title="Edit Lead" onClick={() => handleOpenModal(lead)}>
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                      {isAdminRole && (
                        <button className="btn-icon btn-icon-delete" title="Delete Lead (Admin Only)" onClick={() => onDelete(lead.id)}>
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Lead Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingLead ? 'Edit Lead' : 'Add New Prospect / Lead'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Prospect Name</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                className="form-control"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Lead Source</label>
              <select
                className="form-control"
                value={formData.source}
                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
              >
                <option value="Website">Website</option>
                <option value="Referral">Referral</option>
                <option value="Social Media">Social Media</option>
                <option value="Cold Call">Cold Call</option>
                <option value="Event">Event</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="text"
                className="form-control"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Estimated Deal Value ($)</label>
              <input
                type="number"
                className="form-control"
                required
                value={formData.estimatedValue}
                onChange={(e) => setFormData({ ...formData, estimatedValue: parseFloat(e.target.value) })}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                className="form-control"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary btn-cancel" onClick={() => setIsModalOpen(false)}>
              <i className="fa-solid fa-xmark me-1"></i> Cancel
            </button>
            <button type="submit" className="btn-primary btn-submit-lead">
              <i className={editingLead ? "fa-solid fa-floppy-disk me-1" : "fa-solid fa-bullseye me-1"}></i>
              {editingLead ? 'Save Changes' : 'Create Lead'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default LeadsView;
