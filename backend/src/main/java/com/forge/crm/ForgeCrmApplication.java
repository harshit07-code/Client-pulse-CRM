package com.forge.crm;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ForgeCrmApplication {

    public static void main(String[] args) {
        SpringApplication.run(ForgeCrmApplication.class, args);
        System.out.println("==================================================");
        System.out.println("🚀 Forge CRM Management System Backend Started!");
        System.out.println("📍 Server running on: http://localhost:8080");
        System.out.println("==================================================");
    }
}
