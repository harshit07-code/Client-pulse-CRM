import React, { useState } from 'react';
import Modal from './Modal';

const PaymentsView = ({ payments, customers, projects, onAdd, onUpdate, onDelete, currentRole }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);

  const isAdminRole = currentRole === 'ADMIN';

  const [formData, setFormData] = useState({
    customerName: customers.length > 0 ? customers[0].name : 'Acme Corp',
    projectTitle: projects.length > 0 ? projects[0].title : 'Cloud Migration',
    amount: 15000,
    paymentDate: new Date().toISOString().split('T')[0],
    status: 'Completed',
    paymentMethod: 'Bank Transfer',
  });

  if (!isAdminRole) {
    return (
      <div className="view-container">
        <div className="content-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <div style={{ fontSize: '3rem', color: '#ef4444', marginBottom: '1rem' }}>
            <i className="fa-solid fa-lock"></i>
          </div>
          <h2 style={{ color: '#fff', marginBottom: '0.5rem' }}>Access Restricted</h2>
          <p style={{ color: '#9ca3af', maxWidth: '450px', margin: '0 auto 1.5rem auto' }}>
            Payment records and financial invoices require <strong>ADMIN</strong> role authorization. Please switch to the Admin role in the top header to view or record payments.
          </p>
          <span className="badge badge-high">Role Required: ADMIN</span>
        </div>
      </div>
    );
  }

  const handleOpenModal = (payment = null) => {
    if (payment) {
      setEditingPayment(payment);
      setFormData(payment);
    } else {
      setEditingPayment(null);
      setFormData({
        customerName: customers.length > 0 ? customers[0].name : 'Acme Corp',
        projectTitle: projects.length > 0 ? projects[0].title : 'Cloud Migration',
        amount: 15000,
        paymentDate: new Date().toISOString().split('T')[0],
        status: 'Completed',
        paymentMethod: 'Bank Transfer',
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingPayment) {
      onUpdate(editingPayment.id, formData);
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const filteredPayments = payments.filter(p =>
    p.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.paymentMethod.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="view-container">
      <div className="content-card">
        <div className="card-header-bar">
          <h3>Payment & Revenue Records ({filteredPayments.length})</h3>
          <div className="action-bar">
            <div className="search-wrapper">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn-primary" onClick={() => handleOpenModal()}>
              <i className="fa-solid fa-plus"></i> Record Payment
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Project</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Method</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((pay) => (
                <tr key={pay.id}>
                  <td style={{ fontWeight: '600', color: '#fff' }}>{pay.customerName}</td>
                  <td style={{ color: '#60a5fa' }}>{pay.projectTitle}</td>
                  <td style={{ fontWeight: '700', color: '#34d399' }}>
                    ${(pay.amount || 0).toLocaleString()}
                  </td>
                  <td>{pay.paymentDate}</td>
                  <td><span style={{ fontSize: '0.85rem', color: '#a78bfa' }}>{pay.paymentMethod}</span></td>
                  <td>
                    <span className={`badge badge-${pay.status.toLowerCase()}`}>
                      {pay.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon btn-icon-edit" title="Edit Payment" onClick={() => handleOpenModal(pay)}>
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                      <button className="btn-icon btn-icon-delete" title="Delete Payment" onClick={() => onDelete(pay.id)}>
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingPayment ? 'Edit Payment Record' : 'Record New Transaction'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer Name</label>
            <select
              className="form-control"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
            >
              {customers.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
              {customers.length === 0 && <option value="Acme Corp">Acme Corp</option>}
            </select>
          </div>
          <div className="form-group">
            <label>Project Title</label>
            <select
              className="form-control"
              value={formData.projectTitle}
              onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
            >
              {projects.map(p => (
                <option key={p.id} value={p.title}>{p.title}</option>
              ))}
              {projects.length === 0 && <option value="General Invoice">General Invoice</option>}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Amount ($)</label>
              <input
                type="number"
                className="form-control"
                required
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
              />
            </div>
            <div className="form-group">
              <label>Payment Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={formData.paymentDate}
                onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Payment Method</label>
              <select
                className="form-control"
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
              >
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
                <option value="UPI">UPI</option>
                <option value="PayPal">PayPal</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                className="form-control"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary btn-cancel" onClick={() => setIsModalOpen(false)}>
              <i className="fa-solid fa-xmark me-1"></i> Cancel
            </button>
            <button type="submit" className="btn-primary btn-submit-payment">
              <i className={editingPayment ? "fa-solid fa-floppy-disk me-1" : "fa-solid fa-receipt me-1"}></i>
              {editingPayment ? 'Save Changes' : 'Save Payment'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PaymentsView;
