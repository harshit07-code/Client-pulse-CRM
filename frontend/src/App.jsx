import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import CustomersView from './components/CustomersView';
import LeadsView from './components/LeadsView';
import EmployeesView from './components/EmployeesView';
import ProjectsView from './components/ProjectsView';
import TasksView from './components/TasksView';
import AttendanceView from './components/AttendanceView';
import PaymentsView from './components/PaymentsView';
import { api } from './services/api';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentRole, setCurrentRole] = useState('ADMIN'); // Default ADMIN, switchable to MANAGER or EMPLOYEE

  // Initial state with role support
  const [customers, setCustomers] = useState([
    { id: 1, name: 'Acme Technologies', email: 'contact@acme.com', phone: '+1 555-0192', company: 'Acme Corp', address: '100 Innovation Way, San Jose, CA', status: 'Active' },
    { id: 2, name: 'Skyline Solutions', email: 'info@skylinesolutions.io', phone: '+1 555-0283', company: 'Skyline Ltd', address: '45 Park Avenue, New York, NY', status: 'Active' },
    { id: 3, name: 'Apex Logistics', email: 'support@apexlogistics.com', phone: '+1 555-0471', company: 'Apex Global', address: '782 Harbor Blvd, Chicago, IL', status: 'Active' },
    { id: 4, name: 'Vanguard Systems', email: 'hello@vanguardsys.com', phone: '+1 555-0812', company: 'Vanguard Inc', address: '12 Market Street, Austin, TX', status: 'Inactive' },
  ]);

  const [leads, setLeads] = useState([
    { id: 1, name: 'Robert Downey', email: 'robert@ironcorp.com', phone: '+1 555-1122', company: 'Stark Enterprises', source: 'Website', status: 'Qualified', estimatedValue: 45000 },
    { id: 2, name: 'Sarah Jenkins', email: 'sarah@techspark.io', phone: '+1 555-3344', company: 'TechSpark', source: 'Referral', status: 'New', estimatedValue: 28000 },
    { id: 3, name: 'Michael Vance', email: 'mvance@innovate.com', phone: '+1 555-5566', company: 'Innovate Inc', source: 'Social Media', status: 'Contacted', estimatedValue: 15000 },
    { id: 4, name: 'Elena Rostova', email: 'elena@globallink.org', phone: '+1 555-7788', company: 'GlobalLink', source: 'Cold Call', status: 'Converted', estimatedValue: 60000 },
  ]);

  const [employees, setEmployees] = useState([
    { id: 1, name: 'Alex Rivera', email: 'alex.rivera@clientpulse.io', phone: '+1 555-9011', department: 'Engineering', designation: 'System Administrator', salary: 85000, joiningDate: '2023-01-15', status: 'Active', role: 'ADMIN' },
    { id: 2, name: 'Priya Sharma', email: 'priya.sharma@clientpulse.io', phone: '+1 555-9022', department: 'Sales', designation: 'Sales Manager', salary: 75000, joiningDate: '2023-03-01', status: 'Active', role: 'MANAGER' },
    { id: 3, name: 'David Miller', email: 'david.miller@clientpulse.io', phone: '+1 555-9033', department: 'Product', designation: 'Product Manager', salary: 92000, joiningDate: '2022-11-10', status: 'Active', role: 'MANAGER' },
    { id: 4, name: 'Sophia Chen', email: 'sophia.chen@clientpulse.io', phone: '+1 555-9044', department: 'Design', designation: 'UI/UX Designer', salary: 68000, joiningDate: '2023-06-20', status: 'Active', role: 'EMPLOYEE' },
  ]);

  const [projects, setProjects] = useState([
    { id: 1, title: 'Cloud Migration & Security Upgrade', description: 'Migrate infrastructure to AWS cloud with enhanced zero-trust security architecture.', customerName: 'Acme Technologies', budget: 50000, status: 'In Progress', startDate: '2026-01-10', endDate: '2026-09-30' },
    { id: 2, title: 'Enterprise ERP Dashboard', description: 'Custom React & Spring Boot ERP dashboard for automated logistics management.', customerName: 'Skyline Solutions', budget: 75000, status: 'In Progress', startDate: '2026-02-15', endDate: '2026-11-15' },
    { id: 3, title: 'Mobile CRM App Redesign', description: 'Cross-platform mobile client application for field sales representatives.', customerName: 'Apex Logistics', budget: 35000, status: 'Planning', startDate: '2026-04-01', endDate: '2026-12-01' },
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Setup Database Schema & Models', description: 'Design MySQL relational tables and Spring Data JPA entities.', assignedTo: 'Alex Rivera', projectTitle: 'Cloud Migration & Security Upgrade', priority: 'High', status: 'Completed', dueDate: '2026-02-01' },
    { id: 2, title: 'Implement Role-Based Access Control', description: 'Create user role switcher for Admin, Manager, and Employee.', assignedTo: 'Alex Rivera', projectTitle: 'Enterprise ERP Dashboard', priority: 'High', status: 'In Progress', dueDate: '2026-08-25' },
    { id: 3, title: 'Design UI Wireframes & Prototypes', description: 'Create glassmorphic dark/light UI components in Figma.', assignedTo: 'Sophia Chen', projectTitle: 'Mobile CRM App Redesign', priority: 'Medium', status: 'In Progress', dueDate: '2026-08-30' },
    { id: 4, title: 'Schedule Client Onboarding Call', description: 'Conduct product walk-through and deliver documentation to client team.', assignedTo: 'Priya Sharma', projectTitle: 'Enterprise ERP Dashboard', priority: 'Low', status: 'Pending', dueDate: '2026-09-05' },
  ]);

  const [attendance, setAttendance] = useState([
    { id: 1, employeeName: 'Alex Rivera', date: '2026-08-20', status: 'Present', checkInTime: '09:00 AM', checkOutTime: '05:30 PM' },
    { id: 2, employeeName: 'Priya Sharma', date: '2026-08-20', status: 'Present', checkInTime: '09:15 AM', checkOutTime: '05:45 PM' },
    { id: 3, employeeName: 'David Miller', date: '2026-08-20', status: 'Present', checkInTime: '08:45 AM', checkOutTime: '05:00 PM' },
    { id: 4, employeeName: 'Sophia Chen', date: '2026-08-20', status: 'Leave', checkInTime: '-', checkOutTime: '-' },
  ]);

  const [payments, setPayments] = useState([
    { id: 1, customerName: 'Acme Technologies', projectTitle: 'Data Analytics Portal', amount: 25000, paymentDate: '2026-01-22', status: 'Completed', paymentMethod: 'Bank Transfer' },
    { id: 2, customerName: 'Skyline Solutions', projectTitle: 'Enterprise ERP Dashboard', amount: 37500, paymentDate: '2026-02-18', status: 'Completed', paymentMethod: 'Credit Card' },
    { id: 3, customerName: 'Acme Technologies', projectTitle: 'Cloud Migration & Security Upgrade', amount: 25000, paymentDate: '2026-05-10', status: 'Completed', paymentMethod: 'Bank Transfer' },
    { id: 4, customerName: 'Apex Logistics', projectTitle: 'Mobile CRM App Redesign', amount: 17500, paymentDate: '2026-08-15', status: 'Pending', paymentMethod: 'UPI' },
  ]);

  // Sync with backend API
  useEffect(() => {
    async function loadData() {
      try {
        const custData = await api.getCustomers();
        if (custData && custData.length > 0) setCustomers(custData);

        const leadData = await api.getLeads();
        if (leadData && leadData.length > 0) setLeads(leadData);

        const empData = await api.getEmployees();
        if (empData && empData.length > 0) setEmployees(empData);

        const projData = await api.getProjects();
        if (projData && projData.length > 0) setProjects(projData);

        const taskData = await api.getTasks();
        if (taskData && taskData.length > 0) setTasks(taskData);

        const attData = await api.getAttendance();
        if (attData && attData.length > 0) setAttendance(attData);

        const payData = await api.getPayments();
        if (payData && payData.length > 0) setPayments(payData);
      } catch {
        console.log("Using initial RBAC state while waiting for backend startup");
      }
    }
    loadData();
  }, []);

  // Handlers for Customer CRUD
  const handleAddCustomer = async (newCust) => {
    try {
      const saved = await api.createCustomer(newCust);
      setCustomers([...customers, saved]);
    } catch {
      setCustomers([...customers, { ...newCust, id: Date.now() }]);
    }
  };
  const handleUpdateCustomer = async (id, updated) => {
    try {
      const res = await api.updateCustomer(id, updated);
      setCustomers(customers.map(c => c.id === id ? res : c));
    } catch {
      setCustomers(customers.map(c => c.id === id ? { ...updated, id } : c));
    }
  };
  const handleDeleteCustomer = async (id) => {
    try { await api.deleteCustomer(id); } catch {}
    setCustomers(customers.filter(c => c.id !== id));
  };

  // Handlers for Lead CRUD & Conversion
  const handleAddLead = async (newLead) => {
    try {
      const saved = await api.createLead(newLead);
      setLeads([...leads, saved]);
    } catch {
      setLeads([...leads, { ...newLead, id: Date.now() }]);
    }
  };
  const handleUpdateLead = async (id, updated) => {
    try {
      const res = await api.updateLead(id, updated);
      setLeads(leads.map(l => l.id === id ? res : l));
    } catch {
      setLeads(leads.map(l => l.id === id ? { ...updated, id } : l));
    }
  };
  const handleConvertLead = async (id) => {
    const lead = leads.find(l => l.id === id);
    if (!lead) return;

    try {
      const newCust = await api.convertLead(id);
      setCustomers([...customers, newCust]);
    } catch {
      setCustomers([...customers, {
        id: Date.now(),
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        company: lead.company,
        address: 'Converted from Lead',
        status: 'Active'
      }]);
    }
    setLeads(leads.map(l => l.id === id ? { ...l, status: 'Converted' } : l));
  };
  const handleDeleteLead = async (id) => {
    try { await api.deleteLead(id); } catch {}
    setLeads(leads.filter(l => l.id !== id));
  };

  // Handlers for Employee CRUD
  const handleAddEmployee = async (newEmp) => {
    try {
      const saved = await api.createEmployee(newEmp);
      setEmployees([...employees, saved]);
    } catch {
      setEmployees([...employees, { ...newEmp, id: Date.now() }]);
    }
  };
  const handleUpdateEmployee = async (id, updated) => {
    try {
      const res = await api.updateEmployee(id, updated);
      setEmployees(employees.map(e => e.id === id ? res : e));
    } catch {
      setEmployees(employees.map(e => e.id === id ? { ...updated, id } : e));
    }
  };
  const handleDeleteEmployee = async (id) => {
    try { await api.deleteEmployee(id); } catch {}
    setEmployees(employees.filter(e => e.id !== id));
  };

  // Handlers for Project CRUD
  const handleAddProject = async (newProj) => {
    try {
      const saved = await api.createProject(newProj);
      setProjects([...projects, saved]);
    } catch {
      setProjects([...projects, { ...newProj, id: Date.now() }]);
    }
  };
  const handleUpdateProject = async (id, updated) => {
    try {
      const res = await api.updateProject(id, updated);
      setProjects(projects.map(p => p.id === id ? res : p));
    } catch {
      setProjects(projects.map(p => p.id === id ? { ...updated, id } : p));
    }
  };
  const handleDeleteProject = async (id) => {
    try { await api.deleteProject(id); } catch {}
    setProjects(projects.filter(p => p.id !== id));
  };

  // Handlers for Task CRUD
  const handleAddTask = async (newTask) => {
    try {
      const saved = await api.createTask(newTask);
      setTasks([...tasks, saved]);
    } catch {
      setTasks([...tasks, { ...newTask, id: Date.now() }]);
    }
  };
  const handleUpdateTask = async (id, updated) => {
    try {
      const res = await api.updateTask(id, updated);
      setTasks(tasks.map(t => t.id === id ? res : t));
    } catch {
      setTasks(tasks.map(t => t.id === id ? { ...updated, id } : t));
    }
  };
  const handleDeleteTask = async (id) => {
    try { await api.deleteTask(id); } catch {}
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Handlers for Attendance CRUD
  const handleAddAttendance = async (newAtt) => {
    try {
      const saved = await api.createAttendance(newAtt);
      setAttendance([...attendance, saved]);
    } catch {
      setAttendance([...attendance, { ...newAtt, id: Date.now() }]);
    }
  };
  const handleUpdateAttendance = async (id, updated) => {
    try {
      const res = await api.updateAttendance(id, updated);
      setAttendance(attendance.map(a => a.id === id ? res : a));
    } catch {
      setAttendance(attendance.map(a => a.id === id ? { ...updated, id } : a));
    }
  };
  const handleDeleteAttendance = async (id) => {
    try { await api.deleteAttendance(id); } catch {}
    setAttendance(attendance.filter(a => a.id !== id));
  };

  // Handlers for Payment CRUD
  const handleAddPayment = async (newPay) => {
    try {
      const saved = await api.createPayment(newPay);
      setPayments([...payments, saved]);
    } catch {
      setPayments([...payments, { ...newPay, id: Date.now() }]);
    }
  };
  const handleUpdatePayment = async (id, updated) => {
    try {
      const res = await api.updatePayment(id, updated);
      setPayments(payments.map(p => p.id === id ? res : p));
    } catch {
      setPayments(payments.map(p => p.id === id ? { ...updated, id } : p));
    }
  };
  const handleDeletePayment = async (id) => {
    try { await api.deletePayment(id); } catch {}
    setPayments(payments.filter(p => p.id !== id));
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} currentRole={currentRole} />
      <div className="main-content">
        <Navbar activeTab={activeTab} currentRole={currentRole} setCurrentRole={setCurrentRole} />
        {activeTab === 'dashboard' && (
          <DashboardView
            customers={customers}
            leads={leads}
            employees={employees}
            projects={projects}
            tasks={tasks}
            payments={payments}
          />
        )}
        {activeTab === 'customers' && (
          <CustomersView
            customers={customers}
            onAdd={handleAddCustomer}
            onUpdate={handleUpdateCustomer}
            onDelete={handleDeleteCustomer}
            currentRole={currentRole}
          />
        )}
        {activeTab === 'leads' && (
          <LeadsView
            leads={leads}
            onAdd={handleAddLead}
            onUpdate={handleUpdateLead}
            onConvert={handleConvertLead}
            onDelete={handleDeleteLead}
            currentRole={currentRole}
          />
        )}
        {activeTab === 'employees' && (
          <EmployeesView
            employees={employees}
            onAdd={handleAddEmployee}
            onUpdate={handleUpdateEmployee}
            onDelete={handleDeleteEmployee}
            currentRole={currentRole}
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsView
            projects={projects}
            customers={customers}
            onAdd={handleAddProject}
            onUpdate={handleUpdateProject}
            onDelete={handleDeleteProject}
            currentRole={currentRole}
          />
        )}
        {activeTab === 'tasks' && (
          <TasksView
            tasks={tasks}
            employees={employees}
            projects={projects}
            onAdd={handleAddTask}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
            currentRole={currentRole}
          />
        )}
        {activeTab === 'attendance' && (
          <AttendanceView
            attendance={attendance}
            employees={employees}
            onAdd={handleAddAttendance}
            onUpdate={handleUpdateAttendance}
            onDelete={handleDeleteAttendance}
            currentRole={currentRole}
          />
        )}
        {activeTab === 'payments' && (
          <PaymentsView
            payments={payments}
            customers={customers}
            projects={projects}
            onAdd={handleAddPayment}
            onUpdate={handleUpdatePayment}
            onDelete={handleDeletePayment}
            currentRole={currentRole}
          />
        )}
      </div>
    </div>
  );
};

export default App;
