
package com.dinesmart.backend.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;


/* ==========================================
   RESTAURANT PROFILE UPDATE REQUEST
   PART 18.3
========================================== */

public record UpdateRestaurantRequest(

        @NotBlank(message = "Restaurant name is required")
        @Size(max = 150)
        String name,

        @NotBlank(message = "Description is required")
        @Size(max = 250)
        String description,

        @NotBlank(message = "City is required")
        @Size(max = 100)
        String city,

        @NotBlank(message = "Cuisine is required")
        @Size(max = 150)
        String cuisine,

        @NotNull(message = "Restaurant status is required")
        Boolean open

) {
}
