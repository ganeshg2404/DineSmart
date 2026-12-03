
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.UserEntity;

import com.dinesmart.backend.model.RegisterRequest;
import com.dinesmart.backend.model.AuthResponse;

import com.dinesmart.backend.repository.UserRepository;

import org.springframework.stereotype.Service;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.transaction.annotation.Transactional;

import org.springframework.dao.DataIntegrityViolationException;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Locale;
import java.nio.charset.StandardCharsets;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RestaurantOwnershipService restaurantOwnershipService;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
        UserRepository userRepository,
        PasswordEncoder passwordEncoder,
        RestaurantOwnershipService restaurantOwnershipService) {

    this.userRepository = userRepository;

    this.passwordEncoder = passwordEncoder;

    this.restaurantOwnershipService =
            restaurantOwnershipService;

}

    // REGISTER NEW RESTAURANT OWNER

    @Transactional
    public AuthResponse register(
        RegisterRequest request
    ) {

        String email = request.email()
            .trim()
            .toLowerCase(Locale.ROOT);

        // BCRYPT PASSWORD BYTE LIMIT

        if (
            request.password()
                .getBytes(StandardCharsets.UTF_8)
                .length > 72
        ) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Password exceeds BCrypt byte limit"
            );

        }

        // CHECK DUPLICATE EMAIL

        if (userRepository.existsByEmail(email)) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Unable to register with this email"
            );

        }

        // HASH PASSWORD

        String passwordHash =
            passwordEncoder.encode(
                request.password()
            );

        // CREATE USER

        UserEntity user = new UserEntity(

            request.fullName(),

            request.restaurantName(),

            email,

            passwordHash

        );

        // SAVE USER IN MYSQL

        UserEntity savedUser;

        try {

            savedUser =
                userRepository.saveAndFlush(user);

        } catch (DataIntegrityViolationException ex) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Unable to register account"
            );

        }
        restaurantOwnershipService
        .createRestaurantForOwner(savedUser);

        // RETURN SAFE RESPONSE

        return new AuthResponse(

            true,

            "Registration successful!",

            savedUser.getId(),

            savedUser.getFullName(),

            savedUser.getRestaurantName(),

            savedUser.getEmail(),

            savedUser.getRole().name()

        );

    }

    // GET CURRENT AUTHENTICATED USER

    @Transactional(readOnly = true)
    public AuthResponse getCurrentUser(String email) {

        UserEntity user = userRepository
            .findByEmail(
                email.trim().toLowerCase(Locale.ROOT)
            )
            .filter(UserEntity::isEnabled)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Account unavailable"
                )
            );

        return new AuthResponse(

            true,

            "Authentication successful!",

            user.getId(),

            user.getFullName(),

            user.getRestaurantName(),

            user.getEmail(),

            user.getRole().name()

        );

    }


}
