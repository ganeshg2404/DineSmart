
package com.dinesmart.backend.repository;

import com.dinesmart.backend.entity.RestaurantEntity;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;


/* ==========================================
   DINESMART RESTAURANT REPOSITORY
   PART 18.2
========================================== */

public interface RestaurantRepository
        extends JpaRepository<RestaurantEntity, Long> {


    Optional<RestaurantEntity> findByOwner_Id(
            Long ownerId
    );


    boolean existsByOwner_Id(
            Long ownerId
    );


    List<RestaurantEntity> findByOwnerIsNull();

}
