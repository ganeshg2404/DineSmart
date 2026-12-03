
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.Restaurant;
import com.dinesmart.backend.service.RestaurantService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/restaurants")

@CrossOrigin(origins = {
    "http://localhost:5500",
    "http://127.0.0.1:5500"
})

public class RestaurantController {

    private final RestaurantService restaurantService;


    public RestaurantController(
        RestaurantService restaurantService
    ) {

        this.restaurantService =
            restaurantService;

    }


    @GetMapping
    public List<Restaurant> getRestaurants() {

        return restaurantService.getAllRestaurants();

    }

}
