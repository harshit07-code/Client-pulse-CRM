import React from 'react';

const Sidebar = ({ activeTab, setActiveTab, currentRole }) => {
  const allMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie', allowed: ['ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'customers', label: 'Customers', icon: 'fa-users', allowed: ['ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'leads', label: 'Leads Pipeline', icon: 'fa-bullseye', allowed: ['ADMIN', 'MANAGER'] },
    { id: 'employees', label: 'Employees', icon: 'fa-user-tie', allowed: ['ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'projects', label: 'Projects', icon: 'fa-diagram-project', allowed: ['ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'tasks', label: 'Tasks', icon: 'fa-list-check', allowed: ['ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'attendance', label: 'Attendance', icon: 'fa-calendar-check', allowed: ['ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'payments', label: 'Payments', icon: 'fa-wallet', allowed: ['ADMIN'] },
  ];

  const visibleMenuItems = allMenuItems.filter(item => item.allowed.includes(currentRole));

  return (
    <aside className="sidebar">
      <div className="brand-header">
        <div className="brand-icon">
          <i className="fa-solid fa-chart-line"></i>
        </div>
        <div>
          <div className="brand-title">CLIENTPULSE CRM</div>
        </div>
      </div>

      <nav className="nav-menu">
        {visibleMenuItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <i className={`fa-solid ${item.icon}`}></i>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <div style={{ fontSize: '0.8rem', color: '#9ca3af', marginBottom: '0.3rem' }}>Access Mode: <strong style={{ color: '#fff' }}>{currentRole}</strong></div>
        <div style={{ fontSize: '0.75rem', color: currentRole === 'ADMIN' ? '#f87171' : currentRole === 'MANAGER' ? '#fbbf24' : '#60a5fa', fontWeight: '600' }}>
          {currentRole === 'ADMIN' && '● Full Admin Control'}
          {currentRole === 'MANAGER' && '● Managerial Access'}
          {currentRole === 'EMPLOYEE' && '● Employee View & Log'}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
