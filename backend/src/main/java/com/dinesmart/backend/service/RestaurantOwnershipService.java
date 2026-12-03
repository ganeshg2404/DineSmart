
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.RestaurantEntity;
import com.dinesmart.backend.entity.UserEntity;
import com.dinesmart.backend.model.UserRole;
import com.dinesmart.backend.repository.RestaurantRepository;
import com.dinesmart.backend.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


/* ==========================================
   DINESMART RESTAURANT OWNERSHIP SERVICE
   PART 18.1
========================================== */

@Service
public class RestaurantOwnershipService {

    private final RestaurantRepository restaurantRepository;

    private final UserRepository userRepository;


    public RestaurantOwnershipService(
            RestaurantRepository restaurantRepository,
            UserRepository userRepository) {

        this.restaurantRepository = restaurantRepository;

        this.userRepository = userRepository;

    }


    /* ======================================
       CREATE RESTAURANT FOR OWNER
    ====================================== */

    @Transactional
    public RestaurantEntity createRestaurantForOwner(
            UserEntity owner) {

        if (owner.getId() == null ||
                owner.getRole() != UserRole.OWNER) {

            throw new IllegalArgumentException(
                    "A registered owner account is required"
            );

        }


        return restaurantRepository
                .findByOwner_Id(owner.getId())
                .orElseGet(() -> {

                    RestaurantEntity restaurant =
                            new RestaurantEntity();

                    restaurant.setName(
                            owner.getRestaurantName()
                    );

                    restaurant.setDescription(
                            "Welcome to " +
                            owner.getRestaurantName()
                    );

                    restaurant.setCity(
                            "Not configured"
                    );

                    restaurant.setCuisine(
                            "Not configured"
                    );

                    restaurant.setOpen(false);

                    restaurant.setOwner(owner);

                    return restaurantRepository
                            .saveAndFlush(restaurant);

                });

    }


    /* ======================================
       CONNECT EXISTING OWNER ACCOUNTS
    ====================================== */

    @Transactional
    public void initializeExistingOwners() {

        for (UserEntity user :
                userRepository.findAll()) {

            if (user.getRole() == UserRole.OWNER &&
                    user.isEnabled()) {

                createRestaurantForOwner(user);

            }

        }

    }

}
