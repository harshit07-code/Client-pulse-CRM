package com.forge.crm.config;

import com.forge.crm.model.*;
import com.forge.crm.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CustomerRepository customerRepository;
    private final LeadRepository leadRepository;
    private final EmployeeRepository employeeRepository;
    private final ProjectRepository projectRepository;
    private final TaskRepository taskRepository;
    private final AttendanceRepository attendanceRepository;
    private final PaymentRepository paymentRepository;

    @Autowired
    public DataInitializer(CustomerRepository customerRepository,
                           LeadRepository leadRepository,
                           EmployeeRepository employeeRepository,
                           ProjectRepository projectRepository,
                           TaskRepository taskRepository,
                           AttendanceRepository attendanceRepository,
                           PaymentRepository paymentRepository) {
        this.customerRepository = customerRepository;
        this.leadRepository = leadRepository;
        this.employeeRepository = employeeRepository;
        this.projectRepository = projectRepository;
        this.taskRepository = taskRepository;
        this.attendanceRepository = attendanceRepository;
        this.paymentRepository = paymentRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (customerRepository.count() == 0) {
            System.out.println("🌱 Initializing sample data for Forge CRM...");

            // 1. Customers
            Customer c1 = customerRepository.save(new Customer("Acme Technologies", "contact@acme.com", "+1 555-0192", "Acme Corp", "100 Innovation Way, San Jose, CA", "Active"));
            Customer c2 = customerRepository.save(new Customer("Skyline Solutions", "info@skylinesolutions.io", "+1 555-0283", "Skyline Ltd", "45 Park Avenue, New York, NY", "Active"));
            Customer c3 = customerRepository.save(new Customer("Apex Logistics", "support@apexlogistics.com", "+1 555-0471", "Apex Global", "782 Harbor Blvd, Chicago, IL", "Active"));
            Customer c4 = customerRepository.save(new Customer("Vanguard Systems", "hello@vanguardsys.com", "+1 555-0812", "Vanguard Inc", "12 Market Street, Austin, TX", "Inactive"));

            // 2. Leads
            leadRepository.save(new Lead("Robert Downey", "robert@ironcorp.com", "+1 555-1122", "Stark Enterprises", "Website", "Qualified", 45000.0));
            leadRepository.save(new Lead("Sarah Jenkins", "sarah@techspark.io", "+1 555-3344", "TechSpark", "Referral", "New", 28000.0));
            leadRepository.save(new Lead("Michael Vance", "mvance@innovate.com", "+1 555-5566", "Innovate Inc", "Social Media", "Contacted", 15000.0));
            leadRepository.save(new Lead("Elena Rostova", "elena@globallink.org", "+1 555-7788", "GlobalLink", "Cold Call", "Converted", 60000.0));

            // 3. Employees with Roles (ADMIN, MANAGER, EMPLOYEE)
            employeeRepository.save(new Employee("Alex Rivera", "alex.rivera@forgecrm.com", "+1 555-9011", "Engineering", "System Administrator", 85000.0, "2023-01-15", "Active", "ADMIN"));
            employeeRepository.save(new Employee("Priya Sharma", "priya.sharma@forgecrm.com", "+1 555-9022", "Sales", "Sales Manager", 75000.0, "2023-03-01", "Active", "MANAGER"));
            employeeRepository.save(new Employee("David Miller", "david.miller@forgecrm.com", "+1 555-9033", "Product", "Product Manager", 92000.0, "2022-11-10", "Active", "MANAGER"));
            employeeRepository.save(new Employee("Sophia Chen", "sophia.chen@forgecrm.com", "+1 555-9044", "Design", "UI/UX Designer", 68000.0, "2023-06-20", "Active", "EMPLOYEE"));

            // 4. Projects
            projectRepository.save(new Project("Cloud Migration & Security Upgrade", "Migrate infrastructure to AWS cloud with enhanced zero-trust security architecture.", c1.getName(), 50000.0, "In Progress", "2026-01-10", "2026-09-30"));
            projectRepository.save(new Project("Enterprise ERP Dashboard", "Custom React & Spring Boot ERP dashboard for automated logistics management.", c2.getName(), 75000.0, "In Progress", "2026-02-15", "2026-11-15"));
            projectRepository.save(new Project("Mobile CRM App Redesign", "Cross-platform mobile client application for field sales representatives.", c3.getName(), 35000.0, "Planning", "2026-04-01", "2026-12-01"));
            projectRepository.save(new Project("Data Analytics Portal", "Real-time BI analytics dashboard with custom reporting capabilities.", c1.getName(), 25000.0, "Completed", "2025-08-01", "2026-01-20"));

            // 5. Tasks
            taskRepository.save(new Task("Setup Database Schema & Models", "Design MySQL relational tables and Spring Data JPA entities.", "Alex Rivera", "Cloud Migration & Security Upgrade", "High", "Completed", "2026-02-01"));
            taskRepository.save(new Task("Implement Role-Based Access Control", "Create user role switcher for Admin, Manager, and Employee.", "Alex Rivera", "Enterprise ERP Dashboard", "High", "In Progress", "2026-08-25"));
            taskRepository.save(new Task("Design UI Wireframes & Prototypes", "Create glassmorphic dark/light UI components in Figma.", "Sophia Chen", "Mobile CRM App Redesign", "Medium", "In Progress", "2026-08-30"));
            taskRepository.save(new Task("Schedule Client Onboarding Call", "Conduct product walk-through and deliver documentation to client team.", "Priya Sharma", "Enterprise ERP Dashboard", "Low", "Pending", "2026-09-05"));

            // 6. Attendance
            attendanceRepository.save(new Attendance("Alex Rivera", "2026-08-20", "Present", "09:00 AM", "05:30 PM"));
            attendanceRepository.save(new Attendance("Priya Sharma", "2026-08-20", "Present", "09:15 AM", "05:45 PM"));
            attendanceRepository.save(new Attendance("David Miller", "2026-08-20", "Present", "08:45 AM", "05:00 PM"));
            attendanceRepository.save(new Attendance("Sophia Chen", "2026-08-20", "Leave", "-", "-"));

            // 7. Payments
            paymentRepository.save(new Payment(c1.getName(), "Data Analytics Portal", 25000.0, "2026-01-22", "Completed", "Bank Transfer"));
            paymentRepository.save(new Payment(c2.getName(), "Skyline Solutions", 37500.0, "2026-02-18", "Completed", "Credit Card"));
            paymentRepository.save(new Payment(c1.getName(), "Cloud Migration & Security Upgrade", 25000.0, "2026-05-10", "Completed", "Bank Transfer"));
            paymentRepository.save(new Payment(c3.getName(), "Mobile CRM App Redesign", 17500.0, "2026-08-15", "Pending", "UPI"));

            System.out.println("✅ Sample data with RBAC roles initialized successfully!");
        }
    }
}
