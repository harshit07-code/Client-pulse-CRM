import React from 'react';

const Navbar = ({ activeTab, currentRole, setCurrentRole }) => {
  const getTabTitle = (tab) => {
    switch (tab) {
      case 'dashboard': return 'Analytics & Overview';
      case 'customers': return 'Customer Relationship Management';
      case 'leads': return 'Lead Pipeline & Conversion';
      case 'employees': return 'Employee & Team Management';
      case 'projects': return 'Project Tracking & Status';
      case 'tasks': return 'Task Assignment & Workflow';
      case 'attendance': return 'Employee Attendance Logs';
      case 'payments': return 'Payments & Revenue Invoices';
      default: return 'Dashboard';
    }
  };

  const getRoleBadgeStyle = (role) => {
    switch (role) {
      case 'ADMIN': return { bg: 'rgba(239, 68, 68, 0.2)', color: '#f87171', label: '👑 ADMIN' };
      case 'MANAGER': return { bg: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', label: '👔 MANAGER' };
      case 'EMPLOYEE': return { bg: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', label: '🧑‍💻 EMPLOYEE' };
      default: return { bg: 'rgba(255, 255, 255, 0.1)', color: '#fff', label: role };
    }
  };

  const roleStyle = getRoleBadgeStyle(currentRole);

  return (
    <header className="top-navbar">
      <div className="page-title">
        <i className="fa-solid fa-atom"></i>
        <span>{getTabTitle(activeTab)}</span>
      </div>

      <div className="user-profile">
        {/* Learner Role Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(15, 23, 42, 0.8)', padding: '0.45rem 0.95rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Role:</label>
          <select
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value)}
            style={{
              background: roleStyle.bg,
              color: roleStyle.color,
              border: `1px solid ${roleStyle.color}`,
              borderRadius: '8px',
              padding: '0.3rem 0.65rem',
              fontWeight: '800',
              fontSize: '0.82rem',
              cursor: 'pointer',
              outline: 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <option value="ADMIN" style={{ background: '#0b0f19', color: '#fff' }}>👑 ADMIN (Full Control)</option>
            <option value="MANAGER" style={{ background: '#0b0f19', color: '#fff' }}>👔 MANAGER (Operations)</option>
            <option value="EMPLOYEE" style={{ background: '#0b0f19', color: '#fff' }}>🧑‍💻 EMPLOYEE (View & Log)</option>
          </select>
        </div>

        <div className="avatar" style={{ background: roleStyle.bg, color: roleStyle.color, border: `1px solid ${roleStyle.color}` }}>
          {currentRole.substring(0, 2)}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
