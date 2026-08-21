import React, { useState } from 'react';
import Modal from './Modal';

const TasksView = ({ tasks, employees, projects, onAdd, onUpdate, onDelete, currentRole }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const isEmployeeRole = currentRole === 'EMPLOYEE';
  const isAdminRole = currentRole === 'ADMIN';

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignedTo: employees.length > 0 ? employees[0].name : 'Alex Rivera',
    projectTitle: projects.length > 0 ? projects[0].title : 'Cloud Migration',
    priority: 'Medium',
    status: 'In Progress',
    dueDate: '2026-09-15',
  });

  const handleOpenModal = (task = null) => {
    if (task) {
      setEditingTask(task);
      setFormData(task);
    } else {
      if (isEmployeeRole) return;
      setEditingTask(null);
      setFormData({
        title: '',
        description: '',
        assignedTo: employees.length > 0 ? employees[0].name : 'Alex Rivera',
        projectTitle: projects.length > 0 ? projects[0].title : 'Cloud Migration',
        priority: 'Medium',
        status: 'In Progress',
        dueDate: new Date().toISOString().split('T')[0],
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTask) {
      onUpdate(editingTask.id, formData);
    } else {
      onAdd(formData);
    }
    setIsModalOpen(false);
  };

  const filteredTasks = tasks.filter(t =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.assignedTo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.projectTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="view-container">
      <div className="content-card">
        <div className="card-header-bar">
          <h3>Task Assignments & Workflow ({filteredTasks.length})</h3>
          <div className="action-bar">
            <div className="search-wrapper">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {!isEmployeeRole && (
              <button className="btn-primary" onClick={() => handleOpenModal()}>
                <i className="fa-solid fa-plus"></i> Assign Task
              </button>
            )}
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Task Title</th>
                <th>Project</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td style={{ fontWeight: '600', color: '#fff' }}>
                    {task.title}
                    <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{task.description}</div>
                  </td>
                  <td style={{ color: '#a78bfa' }}>{task.projectTitle}</td>
                  <td style={{ color: '#60a5fa' }}>
                    <i className="fa-solid fa-user-check me-1" style={{ fontSize: '0.75rem' }}></i>
                    {task.assignedTo}
                  </td>
                  <td>
                    <span className={`badge badge-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>{task.dueDate}</td>
                  <td>
                    <span className={`badge badge-${task.status.toLowerCase().replace(' ', '-')}`}>
                      {task.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon btn-icon-edit" title="Update Status / Edit" onClick={() => handleOpenModal(task)}>
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                      {!isEmployeeRole && (
                        <button className="btn-icon btn-icon-delete" title="Delete Task" onClick={() => onDelete(task.id)}>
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

      {/* Add / Edit Task Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? 'Edit Task Assignment' : 'Create & Assign Task'}
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Task Title</label>
            <input
              type="text"
              className="form-control"
              required
              disabled={isEmployeeRole}
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Assigned Employee</label>
              <select
                className="form-control"
                disabled={isEmployeeRole}
                value={formData.assignedTo}
                onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
              >
                {employees.map(emp => (
                  <option key={emp.id} value={emp.name}>{emp.name} ({emp.department})</option>
                ))}
                {employees.length === 0 && <option value="Alex Rivera">Alex Rivera</option>}
              </select>
            </div>
            <div className="form-group">
              <label>Related Project</label>
              <select
                className="form-control"
                disabled={isEmployeeRole}
                value={formData.projectTitle}
                onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
              >
                {projects.map(p => (
                  <option key={p.id} value={p.title}>{p.title}</option>
                ))}
                {projects.length === 0 && <option value="General Tasks">General Tasks</option>}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select
                className="form-control"
                disabled={isEmployeeRole}
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                className="form-control"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              className="form-control"
              required
              disabled={isEmployeeRole}
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Task Instructions / Description</label>
            <textarea
              className="form-control"
              rows="2"
              disabled={isEmployeeRole}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            ></textarea>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary btn-cancel" onClick={() => setIsModalOpen(false)}>
              <i className="fa-solid fa-xmark me-1"></i> Cancel
            </button>
            <button type="submit" className="btn-primary btn-submit-task">
              <i className={editingTask ? "fa-solid fa-floppy-disk me-1" : "fa-solid fa-list-check me-1"}></i>
              {editingTask ? 'Save Status' : 'Assign Task'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TasksView;
