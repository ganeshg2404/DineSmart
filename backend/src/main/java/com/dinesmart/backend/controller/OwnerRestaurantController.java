
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.OwnerRestaurantResponse;
import com.dinesmart.backend.model.UpdateRestaurantRequest;

import com.dinesmart.backend.service.OwnerRestaurantService;

import jakarta.validation.Valid;

import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;


/* ==========================================
   OWNER RESTAURANT CONTROLLER
   PART 18.3
========================================== */

@RestController
@RequestMapping("/api/owner/restaurant")
public class OwnerRestaurantController {

    private final OwnerRestaurantService
            ownerRestaurantService;


    public OwnerRestaurantController(
            OwnerRestaurantService ownerRestaurantService) {

        this.ownerRestaurantService =
                ownerRestaurantService;

    }


    /* GET RESTAURANT PROFILE */

    @GetMapping
    public ResponseEntity<OwnerRestaurantResponse>
            getMyRestaurant(
                    Authentication authentication) {

        return ResponseEntity
                .ok()
                .cacheControl(CacheControl.noStore())
                .body(
                        ownerRestaurantService
                                .getMyRestaurant(
                                        authentication.getName()
                                )
                );

    }


    /* UPDATE RESTAURANT PROFILE */

    @PutMapping
    public ResponseEntity<OwnerRestaurantResponse>
            updateMyRestaurant(

                    Authentication authentication,

                    @Valid
                    @RequestBody
                    UpdateRestaurantRequest request) {

        return ResponseEntity
                .ok()
                .cacheControl(CacheControl.noStore())
                .body(
                        ownerRestaurantService
                                .updateMyRestaurant(
                                        authentication.getName(),
                                        request
                                )
                );

    }

}
