
package com.dinesmart.backend.config;

import com.dinesmart.backend.service.RestaurantOwnershipService;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;


/* ==========================================
   DINESMART OWNERSHIP INITIALIZER
   PART 18.1
========================================== */

@Component
public class RestaurantOwnershipInitializer
        implements ApplicationRunner {

    private final RestaurantOwnershipService
            restaurantOwnershipService;


    public RestaurantOwnershipInitializer(
            RestaurantOwnershipService
                    restaurantOwnershipService) {

        this.restaurantOwnershipService =
                restaurantOwnershipService;

    }


    @Override
    public void run(ApplicationArguments args) {

        restaurantOwnershipService
                .initializeExistingOwners();

        System.out.println(
                "DineSmart restaurant ownership initialized."
        );

    }

}
