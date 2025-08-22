package com.talentbridge.jobsearch;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@SpringBootApplication
@EnableTransactionManagement
public class TalentBridgeJobSearchApplication {

    public static void main(String[] args) {
        SpringApplication.run(TalentBridgeJobSearchApplication.class, args);
        System.out.println("\n" + 
            "===========================================\n" +
            "  TalentBridge Job Search Module Started  \n" +
            "===========================================\n" +
            "API Endpoints Available at: http://localhost:8080/api\n" +
            "Swagger UI (if enabled): http://localhost:8080/swagger-ui.html\n" +
            "===========================================\n");
    }
}