
package com.dinesmart.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {
    "http://127.0.0.1:5500",
    "http://localhost:5500"
})
public class HealthController {

    @GetMapping("/health")
    public Map<String, Object> healthCheck() {

        return Map.of(
            "success", true,
            "status", "ONLINE",
            "application", "DineSmart",
            "message", "DineSmart Backend is running successfully!",
            "version", "1.0.0"
        );

    }

}

