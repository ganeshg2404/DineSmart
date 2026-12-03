
package com.dinesmart.backend.model;

import java.time.Instant;

public record ContactEnquiry(

    String id,

    String fullName,

    String restaurantName,

    String email,

    String phone,

    String subject,

    String message,

    String status,

    Instant createdAt

) {}
