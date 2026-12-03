
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.AuthResponse;
import com.dinesmart.backend.service.AuthService;

import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


/* ==========================================
   DINESMART - DASHBOARD CONTROLLER
   PART 17.7.6
========================================== */

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final AuthService authService;


    /* ======================================
       CONSTRUCTOR
    ====================================== */

    public DashboardController(
            AuthService authService) {

        this.authService = authService;

    }


    /* ======================================
       GET AUTHENTICATED OWNER PROFILE
    ====================================== */

    @GetMapping("/profile")
    public ResponseEntity<AuthResponse> getOwnerProfile(
            Authentication authentication) {

        AuthResponse ownerProfile =
                authService.getCurrentUser(
                        authentication.getName()
                );

        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(ownerProfile);

    }

}
