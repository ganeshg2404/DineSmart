
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.RestaurantEntity;
import com.dinesmart.backend.entity.UserEntity;

import com.dinesmart.backend.model.OwnerRestaurantResponse;
import com.dinesmart.backend.model.UpdateRestaurantRequest;
import com.dinesmart.backend.model.UserRole;

import com.dinesmart.backend.repository.RestaurantRepository;
import com.dinesmart.backend.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Locale;


/* ==========================================
   OWNER RESTAURANT SERVICE
   PART 18.3
========================================== */

@Service
public class OwnerRestaurantService {

    private final RestaurantRepository restaurantRepository;

    private final UserRepository userRepository;


    public OwnerRestaurantService(
            RestaurantRepository restaurantRepository,
            UserRepository userRepository) {

        this.restaurantRepository = restaurantRepository;

        this.userRepository = userRepository;

    }


    /* AUTHENTICATED OWNER */

    private UserEntity getAuthenticatedOwner(
            String email) {

        if (email == null || email.isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Authentication required"
            );

        }

        UserEntity owner = userRepository
                .findByEmail(
                        email.trim().toLowerCase(Locale.ROOT)
                )
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "Account unavailable"
                        )
                );


        if (!owner.isEnabled()) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Account is disabled"
            );

        }


        if (owner.getRole() != UserRole.OWNER) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Owner access required"
            );

        }

        return owner;

    }


    /* FIND OWNER RESTAURANT */

    private RestaurantEntity findRestaurant(
            UserEntity owner) {

        return restaurantRepository
                .findByOwner_Id(owner.getId())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Restaurant not found"
                        )
                );

    }


    /* GET RESTAURANT PROFILE */

    @Transactional(readOnly = true)
    public OwnerRestaurantResponse getMyRestaurant(
            String email) {

        UserEntity owner =
                getAuthenticatedOwner(email);

        RestaurantEntity restaurant =
                findRestaurant(owner);

        return convertToResponse(restaurant, owner);

    }


    /* UPDATE RESTAURANT PROFILE */

    @Transactional
    public OwnerRestaurantResponse updateMyRestaurant(
            String email,
            UpdateRestaurantRequest request) {

        UserEntity owner =
                getAuthenticatedOwner(email);

        RestaurantEntity restaurant =
                findRestaurant(owner);


        restaurant.setName(
                request.name().trim()
        );

        owner.setRestaurantName(request.name().trim());

userRepository.save(owner);

        restaurant.setDescription(
                request.description().trim()
        );

        restaurant.setCity(
                request.city().trim()
        );

        restaurant.setCuisine(
                request.cuisine().trim()
        );

        restaurant.setOpen(
                request.open()
        );


        RestaurantEntity updatedRestaurant =
                restaurantRepository.saveAndFlush(
                        restaurant
                );


        return convertToResponse(
                updatedRestaurant,
                owner
        );

    }


    /* CONVERT ENTITY TO RESPONSE */

    private OwnerRestaurantResponse convertToResponse(
            RestaurantEntity restaurant,
            UserEntity owner) {

        return new OwnerRestaurantResponse(

                true,

                restaurant.getId(),

                owner.getId(),

                restaurant.getName(),

                restaurant.getDescription(),

                restaurant.getCity(),

                restaurant.getCuisine(),

                restaurant.isOpen()

        );

    }

}
