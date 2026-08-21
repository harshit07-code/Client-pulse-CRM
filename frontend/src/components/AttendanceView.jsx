import React, { useState } from 'react';
import Modal from './Modal';

const AttendanceView = ({ attendance, employees, onAdd, onUpdate, onDelete, currentRole }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAttendance, setEditingAttendance] = useState(null);

  const isEmployeeRole = currentRole === 'EMPLOYEE';
  const isAdminRole = currentRole === 'ADMIN';

  const [formData, setFormData] = useState({
    employeeName: employees.length > 0 ? employees[0].name : 'Alex Rivera',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
    checkInTime: '09:00 AM',
    checkOutTime: '05:30 PM',
  });

  const handleOpenModal = (record = null) => {
    if (record) {
      setEditingAttendance(record);
      setFormData(record);
    } else {
      setEditingAttendance(null);
      setFormData({
        employeeName: employees.length > 0 ? employees[0].name : 'Alex Rivera',
        date: new Date().toISOString().split('T')[0],
        status: 'Present',
        checkInTime: '09:00 AM',
        checkOutTime: '05:30 PM',
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingAttendance) {
      onUpdate(editingAttendance.id, formData);
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const filteredAttendance = attendance.filter(a =>
    a.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="view-container">
      <div className="content-card">
        <div className="card-header-bar">
          <h3>Employee Attendance Logs ({filteredAttendance.length})</h3>
          <div className="action-bar">
            <div className="search-wrapper">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search log..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn-primary" onClick={() => handleOpenModal()}>
              <i className="fa-solid fa-calendar-plus"></i> Mark Attendance
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttendance.map((rec) => (
                <tr key={rec.id}>
                  <td style={{ fontWeight: '600', color: '#fff' }}>{rec.employeeName}</td>
                  <td>{rec.date}</td>
                  <td style={{ color: '#34d399' }}>{rec.checkInTime}</td>
                  <td style={{ color: '#fbbf24' }}>{rec.checkOutTime}</td>
                  <td>
                    <span className={`badge badge-${rec.status.toLowerCase().replace(' ', '-')}`}>
                      {rec.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon btn-icon-edit" title="Edit Log" onClick={() => handleOpenModal(rec)}>
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                      {!isEmployeeRole && (
                        <button className="btn-icon btn-icon-delete" title="Delete Log" onClick={() => onDelete(rec.id)}>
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

      {/* Mark / Edit Attendance Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingAttendance ? 'Edit Attendance Record' : 'Mark Daily Attendance'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Employee Name</label>
            <select
              className="form-control"
              value={formData.employeeName}
              onChange={(e) => setFormData({ ...formData, employeeName: e.target.value })}
            >
              {employees.map(emp => (
                <option key={emp.id} value={emp.name}>{emp.name}</option>
              ))}
              {employees.length === 0 && <option value="Alex Rivera">Alex Rivera</option>}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Log Date</label>
              <input
                type="date"
                className="form-control"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                className="form-control"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
                <option value="Half Day">Half Day</option>
                <option value="Leave">Leave</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Check In Time</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 09:00 AM"
                value={formData.checkInTime}
                onChange={(e) => setFormData({ ...formData, checkInTime: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Check Out Time</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. 05:30 PM"
                value={formData.checkOutTime}
                onChange={(e) => setFormData({ ...formData, checkOutTime: e.target.value })}
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editingAttendance ? 'Save Changes' : 'Record Attendance'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AttendanceView;
