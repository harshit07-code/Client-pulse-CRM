package com.forge.crm.service;

import com.forge.crm.model.Customer;
import com.forge.crm.model.Lead;
import com.forge.crm.repository.CustomerRepository;
import com.forge.crm.repository.LeadRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LeadService {

    private final LeadRepository leadRepository;
    private final CustomerRepository customerRepository;

    @Autowired
    public LeadService(LeadRepository leadRepository, CustomerRepository customerRepository) {
        this.leadRepository = leadRepository;
        this.customerRepository = customerRepository;
    }

    public List<Lead> getAllLeads() {
        return leadRepository.findAll();
    }

    public Optional<Lead> getLeadById(Long id) {
        return leadRepository.findById(id);
    }

    public Lead saveLead(Lead lead) {
        return leadRepository.save(lead);
    }

    public Lead updateLead(Long id, Lead updatedLead) {
        Optional<Lead> existingOpt = leadRepository.findById(id);
        if (existingOpt.isPresent()) {
            Lead existing = existingOpt.get();
            existing.setName(updatedLead.getName());
            existing.setEmail(updatedLead.getEmail());
            existing.setPhone(updatedLead.getPhone());
            existing.setCompany(updatedLead.getCompany());
            existing.setSource(updatedLead.getSource());
            existing.setStatus(updatedLead.getStatus());
            existing.setEstimatedValue(updatedLead.getEstimatedValue());
            return leadRepository.save(existing);
        }
        return null;
    }

    public Customer convertLeadToCustomer(Long id) {
        Optional<Lead> leadOpt = leadRepository.findById(id);
        if (leadOpt.isPresent()) {
            Lead lead = leadOpt.get();
            lead.setStatus("Converted");
            leadRepository.save(lead);

            Customer newCustomer = new Customer(
                    lead.getName(),
                    lead.getEmail(),
                    lead.getPhone(),
                    lead.getCompany(),
                    "Converted from Lead",
                    "Active"
            );
            return customerRepository.save(newCustomer);
        }
        return null;
    }

    public void deleteLead(Long id) {
        leadRepository.deleteById(id);
    }
}
