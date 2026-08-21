import React, { useState } from 'react';
import Modal from './Modal';

const EmployeesView = ({ employees, onAdd, onUpdate, onDelete, currentRole }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const isEmployeeRole = currentRole === 'EMPLOYEE';
  const isAdminRole = currentRole === 'ADMIN';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Engineering',
    designation: 'Software Engineer',
    salary: 75000,
    joiningDate: '2026-01-01',
    status: 'Active',
    role: 'EMPLOYEE',
  });

  const handleOpenModal = (employee = null) => {
    if (isEmployeeRole) return;
    if (employee) {
      setEditingEmployee(employee);
      setFormData(employee);
    } else {
      setEditingEmployee(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        department: 'Engineering',
        designation: 'Software Engineer',
        salary: 75000,
        joiningDate: new Date().toISOString().split('T')[0],
        status: 'Active',
        role: 'EMPLOYEE',
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEmployee) {
      onUpdate(editingEmployee.id, formData);
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const filteredEmployees = employees.filter(e =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.designation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="view-container">
      <div className="content-card">
        <div className="card-header-bar">
          <div>
            <h3>Employee Directory ({filteredEmployees.length})</h3>
            {isEmployeeRole && (
              <span style={{ fontSize: '0.75rem', color: '#60a5fa' }}>🔒 Staff directory view for Employee role</span>
            )}
          </div>
          <div className="action-bar">
            <div className="search-wrapper">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search staff..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {!isEmployeeRole && (
              <button className="btn-primary" onClick={() => handleOpenModal()}>
                <i className="fa-solid fa-plus"></i> Register Employee
              </button>
            )}
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>System Role</th>
                <th>Department</th>
                <th>Designation</th>
                {!isEmployeeRole && <th>Salary</th>}
                <th>Joined</th>
                <th>Status</th>
                {!isEmployeeRole && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td style={{ fontWeight: '600', color: '#fff' }}>
                    {emp.name}
                    <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{emp.email} • {emp.phone}</div>
                  </td>
                  <td>
                    <span className={`badge ${emp.role === 'ADMIN' ? 'badge-high' : emp.role === 'MANAGER' ? 'badge-medium' : 'badge-low'}`}>
                      {emp.role || 'EMPLOYEE'}
                    </span>
                  </td>
                  <td><span className="badge badge-in-progress">{emp.department}</span></td>
                  <td>{emp.designation}</td>
                  {!isEmployeeRole && (
                    <td style={{ fontWeight: '600', color: '#34d399' }}>
                      ${(emp.salary || 0).toLocaleString()} / yr
                    </td>
                  )}
                  <td>{emp.joiningDate}</td>
                  <td>
                    <span className={`badge badge-${emp.status.toLowerCase().replace(' ', '-')}`}>
                      {emp.status}
                    </span>
                  </td>
                  {!isEmployeeRole && (
                    <td>
                      <div className="action-buttons">
                        <button className="btn-icon btn-icon-edit" title="Edit Employee" onClick={() => handleOpenModal(emp)}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                        {isAdminRole && (
                          <button className="btn-icon btn-icon-delete" title="Delete Employee (Admin Only)" onClick={() => onDelete(emp.id)}>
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

      {/* Add / Edit Employee Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingEmployee ? 'Edit Employee Record' : 'Register New Employee'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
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
              <label>System Role (RBAC)</label>
              <select
                className="form-control"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="ADMIN">ADMIN (Full Control)</option>
                <option value="MANAGER">MANAGER (Managerial Control)</option>
                <option value="EMPLOYEE">EMPLOYEE (Standard Access)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Department</label>
              <select
                className="form-control"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                <option value="Engineering">Engineering</option>
                <option value="Sales">Sales</option>
                <option value="Product">Product</option>
                <option value="Design">Design</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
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
              <label>Designation</label>
              <input
                type="text"
                className="form-control"
                required
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Salary ($/year)</label>
              <input
                type="number"
                className="form-control"
                required
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: parseFloat(e.target.value) })}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Joining Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={formData.joiningDate}
                onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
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
                <option value="On Leave">On Leave</option>
                <option value="Resigned">Resigned</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary btn-cancel" onClick={() => setIsModalOpen(false)}>
              <i className="fa-solid fa-xmark me-1"></i> Cancel
            </button>
            <button type="submit" className="btn-primary btn-submit-emp">
              <i className={editingEmployee ? "fa-solid fa-floppy-disk me-1" : "fa-solid fa-user-plus me-1"}></i>
              {editingEmployee ? 'Save Changes' : 'Register Employee'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EmployeesView;
