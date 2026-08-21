import React from 'react';

const DashboardView = ({ customers, leads, employees, projects, tasks, payments }) => {
  const totalCustomers = customers.length;
  const totalLeads = leads.length;
  const totalEmployees = employees.length;
  const totalProjects = projects.length;
  const totalTasks = tasks.length;

  const totalRevenue = payments
    .filter(p => p.status === 'Completed')
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <div className="view-container">
      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <div className="stat-label">Total Customers</div>
            <div className="stat-value">{totalCustomers}</div>
          </div>
          <div className="stat-icon icon-blue">
            <i className="fa-solid fa-users"></i>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <div className="stat-label">Leads Pipeline</div>
            <div className="stat-value">{totalLeads}</div>
          </div>
          <div className="stat-icon icon-purple">
            <i className="fa-solid fa-bullseye"></i>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <div className="stat-label">Active Projects</div>
            <div className="stat-value">{totalProjects}</div>
          </div>
          <div className="stat-icon icon-warning">
            <i className="fa-solid fa-diagram-project"></i>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <div className="stat-label">Total Revenue</div>
            <div className="stat-value" style={{ color: '#34d399' }}>
              ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div className="stat-icon icon-green">
            <i className="fa-solid fa-dollar-sign"></i>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        {/* Recent Projects Table */}
        <div className="content-card">
          <div className="card-header-bar">
            <h3><i className="fa-solid fa-diagram-project text-primary me-2"></i> Recent Projects</h3>
          </div>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Project Title</th>
                  <th>Customer</th>
                  <th>Budget</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.slice(0, 5).map((project) => (
                  <tr key={project.id}>
                    <td style={{ fontWeight: '600', color: '#fff' }}>{project.title}</td>
                    <td>{project.customerName}</td>
                    <td>${(project.budget || 0).toLocaleString()}</td>
                    <td>
                      <span className={`badge badge-${(project.status || 'planning').toLowerCase().replace(' ', '-')}`}>
                        {project.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Task Workflow Widget */}
        <div className="content-card">
          <div className="card-header-bar">
            <h3><i className="fa-solid fa-list-check text-primary me-2"></i> Pending Tasks</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {tasks.slice(0, 4).map((task) => (
              <div
                key={task.id}
                style={{
                  background: 'var(--bg-secondary)',
                  padding: '0.85rem',
                  borderRadius: '8px',
                  borderLeft: `4px solid ${task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#f59e0b' : '#3b82f6'}`
                }}
              >
                <div style={{ fontWeight: '600', fontSize: '0.88rem', color: '#fff' }}>{task.title}</div>
                <div style={{ fontSize: '0.78rem', color: '#9ca3af', marginTop: '0.2rem' }}>
                  Assigned: <span style={{ color: '#60a5fa' }}>{task.assignedTo}</span> • Due: {task.dueDate}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
