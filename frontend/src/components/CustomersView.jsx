import React, { useState } from 'react';
import Modal from './Modal';

const CustomersView = ({ customers, onAdd, onUpdate, onDelete, currentRole }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const isEmployeeRole = currentRole === 'EMPLOYEE';
  const isAdminRole = currentRole === 'ADMIN';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    address: '',
    status: 'Active',
  });

  const handleOpenModal = (customer = null) => {
    if (isEmployeeRole) return; // Prevent action for employees
    if (customer) {
      setEditingCustomer(customer);
      setFormData(customer);
    } else {
      setEditingCustomer(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        address: '',
        status: 'Active',
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCustomer) {
      onUpdate(editingCustomer.id, formData);
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="view-container">
      <div className="content-card">
        <div className="card-header-bar">
          <div>
            <h3>Customer Directory ({filteredCustomers.length})</h3>
            {isEmployeeRole && (
              <span style={{ fontSize: '0.75rem', color: '#60a5fa' }}>🔒 Read-only view for Employee role</span>
            )}
          </div>
          <div className="action-bar">
            <div className="search-wrapper">
              <i className="fa-solid fa-magnifying-glass search-icon"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {!isEmployeeRole && (
              <button className="btn-primary" title="Add New Customer" onClick={() => handleOpenModal()}>
                <i className="fa-solid fa-user-plus"></i> Add Customer
              </button>
            )}
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Company</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Status</th>
                {!isEmployeeRole && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td style={{ fontWeight: '600', color: '#fff' }}>{customer.name}</td>
                  <td>{customer.company}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.address}</td>
                  <td>
                    <span className={`badge badge-${customer.status.toLowerCase()}`}>
                      {customer.status}
                    </span>
                  </td>
                  {!isEmployeeRole && (
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon btn-icon-edit" title="Edit Customer" onClick={() => handleOpenModal(customer)}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                        {isAdminRole && (
                          <button className="btn-icon btn-icon-delete" title="Delete Customer (Admin Only)" onClick={() => onDelete(customer.id)}>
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

      {/* Add / Edit Customer Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer / Contact Name</label>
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
              <label>Status</label>
              <select
                className="form-control"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                className="form-control"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea
              className="form-control"
              rows="2"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            ></textarea>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary btn-cancel" onClick={() => setIsModalOpen(false)}>
              <i className="fa-solid fa-xmark me-1"></i> Cancel
            </button>
            <button type="submit" className="btn-primary btn-submit-customer">
              <i className={editingCustomer ? "fa-solid fa-floppy-disk me-1" : "fa-solid fa-user-plus me-1"}></i>
              {editingCustomer ? 'Save Changes' : 'Create Customer'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CustomersView;
