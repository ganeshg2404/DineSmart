
package com.dinesmart.backend.model;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.util.List;

public record OrderRequest(

    @NotNull
    @Min(1)
    @Max(100)
    Integer tableNumber,

    @NotEmpty
    @Size(max = 30)
    List<@NotNull @Valid Item> items

) {

    public record Item(

        @NotNull
        @Positive
        Long menuItemId,

        @NotNull
        @Min(1)
        @Max(20)
        Integer quantity

    ) {}

}


