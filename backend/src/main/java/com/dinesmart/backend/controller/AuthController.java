
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.RegisterRequest;
import com.dinesmart.backend.model.LoginRequest;
import com.dinesmart.backend.model.AuthResponse;

import com.dinesmart.backend.service.AuthService;

import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.http.HttpStatus;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;

import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CsrfToken;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;
import java.util.Locale;
import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    private final AuthenticationManager
        authenticationManager;

    private final SecurityContextRepository
        securityContextRepository;

    public AuthController(

        AuthService authService,

        AuthenticationManager authenticationManager,

        SecurityContextRepository securityContextRepository

    ) {

        this.authService = authService;

        this.authenticationManager =
            authenticationManager;

        this.securityContextRepository =
            securityContextRepository;

    }

    // CSRF TOKEN API

    @GetMapping("/csrf")
    public Map<String, String> csrf(CsrfToken token) {

        return Map.of(

            "headerName", token.getHeaderName(),

            "token", token.getToken()

        );

    }

    // REGISTER API

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(

        @Valid
        @RequestBody
        RegisterRequest request

    ) {

        return authService.register(request);

    }

    // LOGIN API

    @PostMapping("/login")
    public AuthResponse login(

        @Valid
        @RequestBody
        LoginRequest request,

        HttpServletRequest servletRequest,

        HttpServletResponse servletResponse

    ) {

        String email = request.email()
            .trim()
            .toLowerCase(Locale.ROOT);

        if (
            request.password()
                .getBytes(StandardCharsets.UTF_8)
                .length > 72
        ) {

            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            );

        }

        Authentication authentication;

        try {

            authentication =
                authenticationManager.authenticate(

                    new UsernamePasswordAuthenticationToken(

                        email,

                        request.password()

                    )

                );

        } catch (AuthenticationException ex) {

            throw new ResponseStatusException(

                HttpStatus.UNAUTHORIZED,

                "Invalid email or password"

            );

        }

        AuthResponse userResponse =
            authService.getCurrentUser(
                authentication.getName()
            );

        // REGENERATE SESSION AFTER LOGIN

        if (servletRequest.getSession(false) != null) {

            servletRequest.getSession(false)
                .invalidate();

        }

        servletRequest.getSession(true);

        SecurityContext context =
            SecurityContextHolder.createEmptyContext();

        context.setAuthentication(authentication);

        SecurityContextHolder.setContext(context);

        securityContextRepository.saveContext(

            context,

            servletRequest,

            servletResponse

        );

        return userResponse;

    }

    // CURRENT LOGGED-IN USER

    @GetMapping("/me")
    public AuthResponse currentUser(
        Authentication authentication
    ) {

        return authService.getCurrentUser(
            authentication.getName()
        );

    }

}
