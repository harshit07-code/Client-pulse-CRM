package com.forge.crm.service;

import com.forge.crm.model.Payment;
import com.forge.crm.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;

    @Autowired
    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepository.findById(id);
    }

    public Payment savePayment(Payment payment) {
        return paymentRepository.save(payment);
    }

    public Payment updatePayment(Long id, Payment updated) {
        Optional<Payment> existingOpt = paymentRepository.findById(id);
        if (existingOpt.isPresent()) {
            Payment existing = existingOpt.get();
            existing.setCustomerName(updated.getCustomerName());
            existing.setProjectTitle(updated.getProjectTitle());
            existing.setAmount(updated.getAmount());
            existing.setPaymentDate(updated.getPaymentDate());
            existing.setStatus(updated.getStatus());
            existing.setPaymentMethod(updated.getPaymentMethod());
            return paymentRepository.save(existing);
        }
        return null;
    }

    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }
}
