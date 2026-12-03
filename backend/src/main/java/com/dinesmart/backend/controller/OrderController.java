
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.*;
import com.dinesmart.backend.service.OrderService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@ConditionalOnProperty(
    name = "dinesmart.demo.orders.enabled",
    havingValue = "true",
    matchIfMissing = true
)
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CustomerOrder createOrder(
        @Valid @RequestBody OrderRequest request
    ) {
        return orderService.createOrder(request);
    }

    @GetMapping
    public List<CustomerOrder> getOrders(
        @RequestParam(
            name = "status",
            required = false
        )
        OrderStatus status
    ) {
        return orderService.getOrders(status);
    }

    @GetMapping("/{id}")
    public CustomerOrder getOrder(
        @PathVariable("id") Long id
    ) {
        return orderService.getOrder(id);
    }

    @PatchMapping("/{id}/status")
    public CustomerOrder updateStatus(
        @PathVariable("id") Long id,
        @Valid @RequestBody StatusRequest request
    ) {
        return orderService.updateStatus(
            id,
            request.status()
        );
    }

    public record StatusRequest(
        @NotNull OrderStatus status
    ) {}

}
