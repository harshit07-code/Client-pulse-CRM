package com.forge.crm.service;

import com.forge.crm.model.Employee;
import com.forge.crm.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    @Autowired
    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Optional<Employee> getEmployeeById(Long id) {
        return employeeRepository.findById(id);
    }

    public Employee saveEmployee(Employee employee) {
        if (employee.getRole() == null || employee.getRole().isEmpty()) {
            employee.setRole("EMPLOYEE");
        }
        return employeeRepository.save(employee);
    }

    public Employee updateEmployee(Long id, Employee updatedEmployee) {
        Optional<Employee> existingOpt = employeeRepository.findById(id);
        if (existingOpt.isPresent()) {
            Employee existing = existingOpt.get();
            existing.setName(updatedEmployee.getName());
            existing.setEmail(updatedEmployee.getEmail());
            existing.setPhone(updatedEmployee.getPhone());
            existing.setDepartment(updatedEmployee.getDepartment());
            existing.setDesignation(updatedEmployee.getDesignation());
            existing.setSalary(updatedEmployee.getSalary());
            existing.setJoiningDate(updatedEmployee.getJoiningDate());
            existing.setStatus(updatedEmployee.getStatus());
            existing.setRole(updatedEmployee.getRole());
            return employeeRepository.save(existing);
        }
        return null;
    }

    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }
}
