
package com.dinesmart.backend.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record MenuItem(

    Long id,

    @NotBlank
    @Size(max = 100)
    String name,

    @NotBlank
    @Size(max = 500)
    String description,

    @NotNull
    @Positive
    BigDecimal price,

    @NotBlank
    @Size(max = 50)
    String category,

    boolean vegetarian,

    boolean available

) {}

