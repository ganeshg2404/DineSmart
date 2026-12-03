
package com.dinesmart.backend.model;

/* ==========================================
   DINESMART OWNER RESTAURANT RESPONSE
   PART 18.2
========================================== */

public record OwnerRestaurantResponse(

        boolean success,

        Long restaurantId,

        Long ownerId,

        String name,

        String description,

        String city,

        String cuisine,

        boolean open

) {
}
