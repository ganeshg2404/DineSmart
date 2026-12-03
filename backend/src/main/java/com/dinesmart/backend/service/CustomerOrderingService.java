
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.*;
import com.dinesmart.backend.model.*;
import com.dinesmart.backend.repository.*;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@Service
@Transactional
public class CustomerOrderingService {

    private final RestaurantRepository restaurantRepository;
    private final MenuItemRepository menuRepository;
    private final OrderRepository orderRepository;

    public CustomerOrderingService(
            RestaurantRepository restaurantRepository,
            MenuItemRepository menuRepository,
            OrderRepository orderRepository) {

        this.restaurantRepository = restaurantRepository;
        this.menuRepository = menuRepository;
        this.orderRepository = orderRepository;
    }

    private RestaurantEntity findRestaurant(Long id) {

        return restaurantRepository.findById(id)
                .filter(r -> r.getOwner() != null)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Restaurant not found"
                    )
                );
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getMenu(Long restaurantId) {

        RestaurantEntity restaurant =
                findRestaurant(restaurantId);

        List<MenuItem> items = menuRepository
                .findByRestaurant_Id(restaurantId)
                .stream()
                .filter(MenuItemEntity::isAvailable)
                .map(item -> new MenuItem(
                    item.getId(),
                    item.getName(),
                    item.getDescription(),
                    item.getPrice(),
                    item.getCategory(),
                    item.isVegetarian(),
                    item.isAvailable()
                ))
                .toList();

        return Map.of(
            "restaurantId", restaurant.getId(),
            "restaurantName", restaurant.getName(),
            "open", restaurant.isOpen(),
            "items", items
        );
    }

    public Map<String, Object> placeOrder(
            Long restaurantId,
            OrderRequest request) {

        RestaurantEntity restaurant =
                findRestaurant(restaurantId);

        if (!restaurant.isOpen()) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Restaurant is closed"
            );
        }

        CustomerOrderEntity order =
                new CustomerOrderEntity(
                    request.tableNumber()
                );

        order.setRestaurant(restaurant);

        java.util.Set<Long> seen =
                new java.util.HashSet<>();

        for (OrderRequest.Item requested : request.items()) {

            if (!seen.add(requested.menuItemId())) {

                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Duplicate menu item"
                );
            }

            MenuItemEntity item = menuRepository
                .findByIdAndRestaurant_Id(
                    requested.menuItemId(),
                    restaurantId
                )
                .filter(MenuItemEntity::isAvailable)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Menu item unavailable"
                    )
                );

            OrderItemEntity line = new OrderItemEntity(
                item.getId(),
                item.getName(),
                item.getPrice(),
                requested.quantity()
            );

            order.addItem(line);
        }

        CustomerOrderEntity saved =
                orderRepository.saveAndFlush(order);

        return Map.of(
            "success", true,
            "orderId", saved.getId(),
            "tableNumber", saved.getTableNumber(),
            "total", saved.getTotal(),
            "status", saved.getStatus().name(),
            "message", "Order placed successfully!"
        );
    }
}
