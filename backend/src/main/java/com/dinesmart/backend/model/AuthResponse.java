
package com.dinesmart.backend.model;

public record AuthResponse(

    boolean success,

    String message,

    Long userId,

    String fullName,

    String restaurantName,

    String email,

    String role

) {}
