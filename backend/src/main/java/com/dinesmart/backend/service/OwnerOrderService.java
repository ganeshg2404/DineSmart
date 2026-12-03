
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.CustomerOrderEntity;
import com.dinesmart.backend.model.CustomerOrder;
import com.dinesmart.backend.model.OrderLine;
import com.dinesmart.backend.model.OrderStatus;
import com.dinesmart.backend.repository.OrderRepository;
import com.dinesmart.backend.repository.MenuItemRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.*;

@Service
@Transactional
public class OwnerOrderService {

    private final OrderRepository orderRepository;
    private final MenuItemRepository menuRepository;
    private final OwnerRestaurantService restaurantService;

    public OwnerOrderService(
            OrderRepository orderRepository,
            MenuItemRepository menuRepository,
            OwnerRestaurantService restaurantService) {

        this.orderRepository = orderRepository;
        this.menuRepository = menuRepository;
        this.restaurantService = restaurantService;
    }

    private Long getRestaurantId(String email) {

        return restaurantService
                .getMyRestaurant(email)
                .restaurantId();
    }

    @Transactional(readOnly = true)
    public List<CustomerOrder> getOrders(String email) {

        return orderRepository
                .findByRestaurant_IdOrderByIdDesc(
                    getRestaurantId(email)
                )
                .stream()
                .map(this::convert)
                .toList();
    }

    public synchronized CustomerOrder updateStatus(
            String email,
            Long orderId,
            OrderStatus newStatus) {

        CustomerOrderEntity order = orderRepository
                .findByIdAndRestaurant_Id(
                    orderId,
                    getRestaurantId(email)
                )
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Order not found"
                    )
                );

        OrderStatus current = order.getStatus();

        boolean allowed =
                current == newStatus ||

                (current == OrderStatus.NEW &&
                 newStatus == OrderStatus.PREPARING) ||

                (current == OrderStatus.PREPARING &&
                 newStatus == OrderStatus.READY) ||

                (current == OrderStatus.READY &&
                 newStatus == OrderStatus.SERVED);

        if (!allowed) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Invalid order status transition"
            );
        }

        order.setStatus(newStatus);

        return convert(
            orderRepository.saveAndFlush(order)
        );
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getStatistics(String email) {

        Long restaurantId = getRestaurantId(email);

        List<CustomerOrderEntity> orders =
                orderRepository
                    .findByRestaurant_IdOrderByIdDesc(
                        restaurantId
                    );

        long newOrders = count(orders, OrderStatus.NEW);

        long preparing = count(
            orders, OrderStatus.PREPARING
        );

        long ready = count(orders, OrderStatus.READY);

        long served = count(orders, OrderStatus.SERVED);

        BigDecimal revenue = orders.stream()
                .filter(order ->
                    order.getStatus() == OrderStatus.SERVED
                )
                .map(CustomerOrderEntity::getTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        ZoneId zone = ZoneId.of("Asia/Kolkata");

        LocalDate today = LocalDate.now(zone);

        List<Map<String, Object>> weeklyRevenue =
                new ArrayList<>();

        for (int i = 6; i >= 0; i--) {

            LocalDate date = today.minusDays(i);

            BigDecimal dailyRevenue = orders.stream()

                .filter(order ->
                    order.getStatus() == OrderStatus.SERVED
                )

                .filter(order ->
                    order.getCreatedAt()
                        .atZone(zone)
                        .toLocalDate()
                        .equals(date)
                )

                .map(CustomerOrderEntity::getTotal)

                .reduce(BigDecimal.ZERO, BigDecimal::add);

            weeklyRevenue.add(Map.of(
                "date", date.toString(),
                "revenue", dailyRevenue
            ));
        }

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("success", true);
        result.put("totalRevenue", revenue);
        result.put("totalOrders", orders.size());

        result.put(
            "menuItems",
            menuRepository
                .findByRestaurant_Id(restaurantId)
                .size()
        );

        result.put(
            "activeOrders",
            newOrders + preparing + ready
        );

        result.put("newOrders", newOrders);
        result.put("preparingOrders", preparing);
        result.put("readyOrders", ready);
        result.put("servedOrders", served);
        result.put("weeklyRevenue", weeklyRevenue);

        return result;
    }

    private long count(
            List<CustomerOrderEntity> orders,
            OrderStatus status) {

        return orders.stream()
                .filter(order ->
                    order.getStatus() == status
                )
                .count();
    }

    private CustomerOrder convert(
            CustomerOrderEntity order) {

        List<OrderLine> items = order.getItems()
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
            order.getId(),
            order.getTableNumber(),
            items,
            order.getTotal(),
            order.getStatus(),
            order.getCreatedAt()
        );
    }
}
