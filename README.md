# 🚀 Forge CRM Management System

A full-stack **CRM Management System** designed for learners and students to easily manage Customers, Leads, Employees, Projects, Tasks, Attendance, and Payments in one centralized platform.

Built with **Java Spring Boot**, **Hibernate**, **Spring Data JPA**, **MySQL**, **React.js**, **HTML5**, **CSS3**, and **Bootstrap Icons**.

---

## 🔹 Features & Modules

1. **Analytics Dashboard**: Real-time KPI summaries for total customers, leads pipeline, revenue, active projects, and pending tasks.
2. **Customer Relationship Management**: Complete CRUD operations for customer records, contact info, and status.
3. **Lead Management & One-Click Conversion**: Track leads through stages (*New*, *Contacted*, *Qualified*, *Converted*, *Lost*) and convert qualified leads directly into customers.
4. **Employee Management**: Staff directory, department categorization, salaries, joining dates, and employment status.
5. **Project Tracking**: Manage project portfolios, budgets, timelines, and delivery statuses (*Planning*, *In Progress*, *Completed*, *On Hold*).
6. **Task Assignment & Workflow**: Assign priority-based tasks (*High*, *Medium*, *Low*) to specific employees linked to active projects.
7. **Attendance Logging**: Log daily employee attendance (*Present*, *Absent*, *Half Day*, *Leave*) with check-in & check-out times.
8. **Payments & Revenue Tracking**: Track financial payments, invoices, payment status (*Completed*, *Pending*, *Failed*), and payment methods (*Bank Transfer*, *Credit Card*, *UPI*, *PayPal*).

---

## 💻 Tech Stack

- **Backend**: Java 17 | Spring Boot 3.1.5 | Spring Data JPA | Hibernate | MySQL Connector
- **Frontend**: React.js | Vite | HTML5 | CSS3 (Modern Glassmorphic Dark Theme) | FontAwesome 6
- **Database**: MySQL Database (`username: root`, `password: root`)
- **Security**: **NO JWT** & **NO Spring Security** (Simple CORS configuration for direct REST API testing)

---

## 🛠️ How to Run the Application

### 1. Database Setup (MySQL)
Make sure your MySQL server is running on `localhost:3306`.
- **Username**: `root`
- **Password**: `root`
*(The Spring Boot application automatically creates the `forge_crm_db` database on startup if it doesn't already exist!)*

---

### 2. Start the Spring Boot Backend

Open your terminal in the backend directory:
```bash
cd backend
mvn spring-boot:run
```
*(Or import the project into IntelliJ IDEA / Eclipse / VS Code and run `ForgeCrmApplication.java`)*

- Backend REST API will start at: `http://localhost:8080`
- Sample data is automatically seeded on startup!

---

### 3. Start the React Frontend

Open a new terminal in the frontend directory:
```bash
cd frontend
npm install
npm run dev
```

- Access the frontend dashboard at: `http://localhost:3000`

---

## 📂 Project Structure

```
forge-crm/
├── backend/
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/com/forge/crm/
│           │   ├── ForgeCrmApplication.java
│           │   ├── config/DataInitializer.java
│           │   ├── controller/ (Customer, Lead, Employee, Project, Task, Attendance, Payment, Dashboard)
│           │   ├── model/ (Customer, Lead, Employee, Project, Task, Attendance, Payment)
│           │   ├── repository/ (JPA Repositories)
│           │   └── service/ (Business Logic Services)
│           └── resources/
│               └── application.properties
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/
        └── services/api.js
```
