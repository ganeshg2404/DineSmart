
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.RestaurantEntity;
import com.dinesmart.backend.model.Restaurant;
import com.dinesmart.backend.repository.RestaurantRepository;

import jakarta.annotation.PostConstruct;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;


/* ==========================================
   DINESMART RESTAURANT SERVICE
   PART 18.2 - UPDATED
========================================== */

@Service
public class RestaurantService {

    private final RestaurantRepository restaurantRepository;


    public RestaurantService(
            RestaurantRepository restaurantRepository) {

        this.restaurantRepository = restaurantRepository;

    }


    /* ======================================
       INITIALIZE DEMO RESTAURANT
    ====================================== */

    @PostConstruct
    public void initializeRestaurants() {

        if (restaurantRepository.count() == 0) {

            RestaurantEntity restaurant =
                    new RestaurantEntity();

            restaurant.setName(
                    "DineSmart Demo Restaurant"
            );

            restaurant.setDescription(
                    "Premium food and smart dining experience"
            );

            restaurant.setCity("Vadodara");

            restaurant.setCuisine(
                    "Indian, Italian, Continental"
            );

            restaurant.setOpen(true);

            restaurantRepository.save(restaurant);

        }

    }


    /* ======================================
       GET PUBLIC DEMO RESTAURANTS
    ====================================== */

    @Transactional(readOnly = true)
    public List<Restaurant> getAllRestaurants() {

        return restaurantRepository
                .findByOwnerIsNull()
                .stream()
                .map(this::convertToModel)
                .toList();

    }


    /* ======================================
       CONVERT ENTITY TO MODEL
    ====================================== */

    private Restaurant convertToModel(
            RestaurantEntity restaurant) {

        return new Restaurant(

                restaurant.getId(),

                restaurant.getName(),

                restaurant.getDescription(),

                restaurant.getCity(),

                restaurant.getCuisine(),

                restaurant.isOpen()

        );

    }

}
