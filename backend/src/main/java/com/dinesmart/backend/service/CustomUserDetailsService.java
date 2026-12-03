
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.UserEntity;
import com.dinesmart.backend.repository.UserRepository;

import org.springframework.stereotype.Service;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.util.Locale;

@Service
public class CustomUserDetailsService
    implements UserDetailsService {

    private final UserRepository userRepository;

    public CustomUserDetailsService(
        UserRepository userRepository
    ) {

        this.userRepository = userRepository;

    }

    @Override
    public UserDetails loadUserByUsername(
        String email
    ) throws UsernameNotFoundException {

        String normalizedEmail = email
            .trim()
            .toLowerCase(Locale.ROOT);

        UserEntity user = userRepository
            .findByEmail(normalizedEmail)
            .orElseThrow(() ->
                new UsernameNotFoundException(
                    "Invalid email or password"
                )
            );

        return User.builder()

            .username(user.getEmail())

            .password(user.getPasswordHash())

            .roles(user.getRole().name())

            .disabled(!user.isEnabled())

            .build();

    }

}
