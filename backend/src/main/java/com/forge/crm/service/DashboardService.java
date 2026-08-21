package com.forge.crm.service;

import com.forge.crm.model.Payment;
import com.forge.crm.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {

    private final CustomerRepository customerRepository;
    private final LeadRepository leadRepository;
    private final EmployeeRepository employeeRepository;
    private final ProjectRepository projectRepository;
    private final TaskRepository taskRepository;
    private final PaymentRepository paymentRepository;

    @Autowired
    public DashboardService(CustomerRepository customerRepository,
                            LeadRepository leadRepository,
                            EmployeeRepository employeeRepository,
                            ProjectRepository projectRepository,
                            TaskRepository taskRepository,
                            PaymentRepository paymentRepository) {
        this.customerRepository = customerRepository;
        this.leadRepository = leadRepository;
        this.employeeRepository = employeeRepository;
        this.projectRepository = projectRepository;
        this.taskRepository = taskRepository;
        this.paymentRepository = paymentRepository;
    }

    public Map<String, Object> getDashboardSummary() {
        Map<String, Object> stats = new HashMap<>();

        long totalCustomers = customerRepository.count();
        long totalLeads = leadRepository.count();
        long totalEmployees = employeeRepository.count();
        long totalProjects = projectRepository.count();
        long totalTasks = taskRepository.count();

        // Calculate total revenue from completed payments
        List<Payment> payments = paymentRepository.findAll();
        double totalRevenue = 0.0;
        for (Payment payment : payments) {
            if ("Completed".equalsIgnoreCase(payment.getStatus())) {
                totalRevenue += (payment.getAmount() != null ? payment.getAmount() : 0.0);
            }
        }

        stats.put("totalCustomers", totalCustomers);
        stats.put("totalLeads", totalLeads);
        stats.put("totalEmployees", totalEmployees);
        stats.put("totalProjects", totalProjects);
        stats.put("totalTasks", totalTasks);
        stats.put("totalRevenue", totalRevenue);

        return stats;
    }
}
