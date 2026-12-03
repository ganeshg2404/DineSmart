
package com.dinesmart.backend.model;

import jakarta.validation.constraints.*;

public record ContactRequest(

    @NotBlank
    @Size(max = 100)
    String fullName,

    @NotBlank
    @Size(max = 150)
    String restaurantName,

    @NotBlank
    @Email
    @Size(max = 150)
    String email,

    @Size(max = 25)
    String phone,

    @NotBlank
    @Pattern(
        regexp = "qr-menu|ai-ordering|dashboard|kitchen|complete|other"
    )
    String subject,

    @NotBlank
    @Size(max = 2000)
    String message

) {}

