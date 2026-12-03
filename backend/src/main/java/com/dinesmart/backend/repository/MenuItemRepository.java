package com.dinesmart.backend.repository;

import com.dinesmart.backend.entity.MenuItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MenuItemRepository
        extends JpaRepository<MenuItemEntity, Long> {

    List<MenuItemEntity> findByRestaurantIsNull();

    Optional<MenuItemEntity> findByIdAndRestaurantIsNull(
            Long id
    );

    List<MenuItemEntity> findByRestaurant_Id(
            Long restaurantId
    );

    Optional<MenuItemEntity> findByIdAndRestaurant_Id(
            Long id,
            Long restaurantId
    );
}