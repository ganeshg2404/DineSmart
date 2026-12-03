
package com.dinesmart.backend.config;

import com.dinesmart.backend.service.CustomUserDetailsService;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;


/* ==========================================
   DINESMART SECURITY CONFIGURATION
   PART 23 - CLOUD DEPLOYMENT UPDATE
========================================== */

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    /* ======================================
       PASSWORD ENCODER
    ====================================== */

    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder(12);

    }


    /* ======================================
       AUTHENTICATION MANAGER
    ====================================== */

    @Bean
    public AuthenticationManager authenticationManager(

            CustomUserDetailsService userDetailsService,

            PasswordEncoder passwordEncoder) {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider(
                        userDetailsService
                );

        provider.setPasswordEncoder(passwordEncoder);

        return new ProviderManager(provider);

    }


    /* ======================================
       SECURITY CONTEXT REPOSITORY
    ====================================== */

    @Bean
    public SecurityContextRepository
            securityContextRepository() {

        return new HttpSessionSecurityContextRepository();

    }


    /* ======================================
       SECURITY FILTER CHAIN
    ====================================== */

    @Bean
    public SecurityFilterChain securityFilterChain(

            HttpSecurity http,

            SecurityContextRepository
                    securityContextRepository

    ) throws Exception {

        http

            /* CORS CONFIGURATION */

            .cors(Customizer.withDefaults())


            /* CSRF PROTECTION */

            .csrf(csrf -> csrf

                .ignoringRequestMatchers(

                    "/api/orders",

                    "/api/orders/**",

                    "/api/contact"

                )

            )


            /* SECURITY CONTEXT */

            .securityContext(context -> context

                .securityContextRepository(
                    securityContextRepository
                )

                .requireExplicitSave(true)

            )


            /* SESSION MANAGEMENT */

            .sessionManagement(session -> session

                .sessionCreationPolicy(
                    SessionCreationPolicy.IF_REQUIRED
                )

            )


            /* ==================================
               AUTHORIZATION RULES
            ================================== */

            .authorizeHttpRequests(auth -> auth


                /* PUBLIC FRONTEND PAGES */

                .requestMatchers(

                    HttpMethod.GET,

                    "/",

                    "/index.html",

                    "/login.html",

                    "/register.html",

                    "/dashboard.html",

                    "/customer.html",

                    "/favicon.ico"

                ).permitAll()


                /* PUBLIC STATIC RESOURCES */

                .requestMatchers(

                    HttpMethod.GET,

                    "/css/**",

                    "/js/**",

                    "/images/**"

                ).permitAll()


                /* CORS PREFLIGHT */

                .requestMatchers(

                    HttpMethod.OPTIONS,

                    "/api/**"

                ).permitAll()


                /* PUBLIC MENU - READ ONLY */

                .requestMatchers(

                    HttpMethod.GET,

                    "/api/menu",

                    "/api/menu/**"

                ).permitAll()


                /* BLOCK PUBLIC MENU MODIFICATIONS */

                .requestMatchers(

                    "/api/menu",

                    "/api/menu/**"

                ).denyAll()


                /* PUBLIC CUSTOMER MENU */

                .requestMatchers(

                    HttpMethod.GET,

                    "/api/customer/restaurants/*/menu"

                ).permitAll()


                /* PUBLIC CUSTOMER ORDERING */

                .requestMatchers(

                    HttpMethod.POST,

                    "/api/customer/restaurants/*/orders"

                ).permitAll()


                /* PUBLIC AI ASSISTANT */

                .requestMatchers(

                    HttpMethod.POST,

                    "/api/ai/chat/*",

                    "/api/ai/demo"

                ).permitAll()


                /* PUBLIC DEMO APIs */

                .requestMatchers(

                    "/api/auth/register",

                    "/api/auth/login",

                    "/api/auth/csrf",

                    "/api/health",

                    "/api/database/health",

                    "/api/restaurants",

                    "/api/orders",

                    "/api/orders/**",

                    "/api/contact",

                    "/error"

                ).permitAll()


                /* PROTECTED OWNER DASHBOARD APIs */

                .requestMatchers(

                    "/api/dashboard",

                    "/api/dashboard/**"

                ).hasRole("OWNER")


                /* PROTECTED OWNER APIs */

                .requestMatchers(

                    "/api/owner",

                    "/api/owner/**"

                ).hasRole("OWNER")


                /* ALL OTHER REQUESTS */

                .anyRequest().authenticated()

            )


            /* UNAUTHORIZED RESPONSE */

            .exceptionHandling(exception -> exception

                .authenticationEntryPoint(

                    new HttpStatusEntryPoint(
                        HttpStatus.UNAUTHORIZED
                    )

                )

            )


            /* DISABLE DEFAULT SPRING LOGIN */

            .formLogin(form -> form.disable())

            .httpBasic(basic -> basic.disable())


            /* SECURE LOGOUT */

            .logout(logout -> logout

                .logoutUrl("/api/auth/logout")

                .invalidateHttpSession(true)

                .clearAuthentication(true)

                .deleteCookies("JSESSIONID")

                .logoutSuccessHandler(

                    (request, response, authentication) ->

                        response.setStatus(204)

                )

            );


        return http.build();

    }


    /* ======================================
       CORS CONFIGURATION
    ====================================== */

    @Bean
    public CorsConfigurationSource
            corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();


        /* ALLOWED FRONTEND ORIGINS */

        configuration.setAllowedOrigins(

            List.of(

                "http://localhost:5500",

                "http://127.0.0.1:5500",

                "http://localhost:5502",

                "http://127.0.0.1:5502"

            )

        );


        /* ALLOWED HTTP METHODS */

        configuration.setAllowedMethods(

            List.of(

                "GET",

                "POST",

                "PUT",

                "PATCH",

                "DELETE",

                "OPTIONS"

            )

        );


        /* ALLOWED HEADERS */

        configuration.setAllowedHeaders(

            List.of(

                "Content-Type",

                "Authorization",

                "X-CSRF-TOKEN",

                "X-XSRF-TOKEN"

            )

        );


        /* ALLOW SESSION COOKIES */

        configuration.setAllowCredentials(true);


        /* PREFLIGHT CACHE */

        configuration.setMaxAge(3600L);


        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();


        source.registerCorsConfiguration(

                "/api/**",

                configuration

        );


        return source;

    }

}

/* ==========================================
   END SECURITY CONFIGURATION
========================================== */
