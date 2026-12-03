
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.CustomerOrderEntity;
import com.dinesmart.backend.entity.OrderItemEntity;

import com.dinesmart.backend.model.CustomerOrder;
import com.dinesmart.backend.model.OrderRequest;
import com.dinesmart.backend.model.OrderLine;
import com.dinesmart.backend.model.OrderStatus;
import com.dinesmart.backend.model.MenuItem;

import com.dinesmart.backend.repository.OrderRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;


/* ==========================================
   DINESMART - DEMO ORDER SERVICE
   PART 23 - RESTAURANT ISOLATION
========================================== */

@Service
@Transactional
public class OrderService {

    private final OrderRepository orderRepository;

    private final MenuService menuService;


    public OrderService(
        OrderRepository orderRepository,
        MenuService menuService
    ) {

        this.orderRepository = orderRepository;
        this.menuService = menuService;

    }


    /* ======================================
       CREATE DEMO CUSTOMER ORDER
    ====================================== */

    public CustomerOrder createOrder(
        OrderRequest request
    ) {

        CustomerOrderEntity order =
            new CustomerOrderEntity(
                request.tableNumber()
            );

        for (OrderRequest.Item item : request.items()) {

            MenuItem menuItem =
                menuService.getItemById(
                    item.menuItemId()
                );

            if (!menuItem.available()) {

                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Menu item is unavailable"
                );

            }

            OrderItemEntity orderItem =
                new OrderItemEntity(
                    menuItem.id(),
                    menuItem.name(),
                    menuItem.price(),
                    item.quantity()
                );

            order.addItem(orderItem);

        }

        CustomerOrderEntity savedOrder =
            orderRepository.save(order);

        return convertToModel(savedOrder);

    }


    /* ======================================
       GET DEMO ORDERS ONLY
    ====================================== */

    @Transactional(readOnly = true)
    public List<CustomerOrder> getOrders(
        OrderStatus status
    ) {

        List<CustomerOrderEntity> orders;

        if (status == null) {

            orders =
                orderRepository
                    .findByRestaurantIsNullOrderByIdAsc();

        } else {

            orders =
                orderRepository
                    .findByRestaurantIsNullAndStatusOrderByIdAsc(
                        status
                    );

        }

        return orders.stream()
            .map(this::convertToModel)
            .toList();

    }


    /* ======================================
       FIND DEMO ORDER ONLY
    ====================================== */

    private CustomerOrderEntity findOrder(Long id) {

        return orderRepository
            .findByIdAndRestaurantIsNull(id)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Demo order not found"
                )
            );

    }


    /* ======================================
       GET SINGLE DEMO ORDER
    ====================================== */

    @Transactional(readOnly = true)
    public CustomerOrder getOrder(Long id) {

        return convertToModel(
            findOrder(id)
        );

    }


    /* ======================================
       UPDATE DEMO KITCHEN ORDER STATUS
    ====================================== */

    public synchronized CustomerOrder updateStatus(
        Long id,
        OrderStatus newStatus
    ) {

        CustomerOrderEntity order =
            findOrder(id);

        OrderStatus currentStatus =
            order.getStatus();

        if (currentStatus == newStatus) {

            return convertToModel(order);

        }

        boolean validTransition =
            switch (currentStatus) {

                case NEW ->
                    newStatus == OrderStatus.PREPARING;

                case PREPARING ->
                    newStatus == OrderStatus.READY;

                case READY ->
                    newStatus == OrderStatus.SERVED;

                case SERVED -> false;

            };

        if (!validTransition) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Invalid order status transition"
            );

        }

        order.setStatus(newStatus);

        return convertToModel(
            orderRepository.save(order)
        );

    }


    /* ======================================
       CONVERT ENTITY TO API MODEL
    ====================================== */

    private CustomerOrder convertToModel(
        CustomerOrderEntity entity
    ) {

        List<OrderLine> items =
            entity.getItems()
                .stream()
                .map(item -> new OrderLine(
                    item.getMenuItemId(),
                    item.getName(),
                    item.getPrice(),
                    item.getQuantity(),
                    item.getSubtotal()
                ))
                .toList();

        return new CustomerOrder(
            entity.getId(),
            entity.getTableNumber(),
            items,
            entity.getTotal(),
            entity.getStatus(),
            entity.getCreatedAt()
        );

    }

}

/* ==========================================
   END OF DEMO ORDER SERVICE
========================================== */
