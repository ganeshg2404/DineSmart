
package com.dinesmart.backend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.dao.DataAccessException;

import java.util.Map;

@RestController
@RequestMapping("/api/database")

public class DatabaseHealthController {

    private final JdbcTemplate jdbcTemplate;

    public DatabaseHealthController(
        JdbcTemplate jdbcTemplate
    ) {

        this.jdbcTemplate = jdbcTemplate;

    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>>
        checkDatabase() {

        try {

            String database =
                jdbcTemplate.queryForObject(
                    "SELECT DATABASE()",
                    String.class
                );

            String version =
                jdbcTemplate.queryForObject(
                    "SELECT VERSION()",
                    String.class
                );

            return ResponseEntity.ok(

                Map.of(
                    "success", true,
                    "status", "CONNECTED",
                    "database", database,
                    "version", version,
                    "message",
                    "DineSmart MySQL connection successful!"
                )

            );

        } catch (DataAccessException error) {

            return ResponseEntity
                .status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(

                    Map.of(
                        "success", false,
                        "status", "DISCONNECTED",
                        "message",
                        "Unable to connect to MySQL"
                    )

                );

        }

    }

}

