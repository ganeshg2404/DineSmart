
package com.dinesmart.backend.entity;

import com.dinesmart.backend.model.UserRole;

import jakarta.persistence.*;

import java.time.Instant;
import java.util.Locale;

@Entity
@Table(
    name = "users",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_users_email",
            columnNames = "email"
        )
    }
)
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, length = 150)
    private String restaurantName;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(nullable = false, length = 255)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private UserRole role;

    @Column(nullable = false)
    private boolean enabled;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected UserEntity() {
    }

    public UserEntity(
        String fullName,
        String restaurantName,
        String email,
        String passwordHash
    ) {

        this.fullName = fullName.trim();

        this.restaurantName = restaurantName.trim();

        this.email = email.trim()
            .toLowerCase(Locale.ROOT);

        this.passwordHash = passwordHash;

        this.role = UserRole.OWNER;

        this.enabled = true;

        this.createdAt = Instant.now();

    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getRestaurantName() {
        return restaurantName;
    }

    public String getEmail() {
        return email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public UserRole getRole() {
        return role;
    }

    public boolean isEnabled() {
        return enabled;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public void setRestaurantName(String restaurantName) {
    this.restaurantName = restaurantName.trim();
}

}
