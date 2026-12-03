
package com.dinesmart.backend.repository;

import com.dinesmart.backend.entity.CustomerOrderEntity;
import com.dinesmart.backend.model.OrderStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository
        extends JpaRepository<CustomerOrderEntity, Long> {

    List<CustomerOrderEntity> findAllByOrderByIdAsc();

    List<CustomerOrderEntity> findByStatusOrderByIdAsc(
            OrderStatus status
    );

    List<CustomerOrderEntity>
        findByRestaurantIsNullOrderByIdAsc();

    List<CustomerOrderEntity>
        findByRestaurantIsNullAndStatusOrderByIdAsc(
            OrderStatus status
        );

    Optional<CustomerOrderEntity>
        findByIdAndRestaurantIsNull(Long id);

    List<CustomerOrderEntity>
        findByRestaurant_IdOrderByIdDesc(
            Long restaurantId
        );

    Optional<CustomerOrderEntity>
        findByIdAndRestaurant_Id(
            Long id,
            Long restaurantId
        );
}
