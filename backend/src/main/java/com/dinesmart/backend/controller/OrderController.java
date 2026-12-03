
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.*;
import com.dinesmart.backend.service.OrderService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/orders")

@CrossOrigin(origins = {
    "http://localhost:5500",
    "http://127.0.0.1:5500"
})

public class OrderController {

    private final OrderService orderService;


    public OrderController(OrderService orderService) {

        this.orderService = orderService;

    }


    // CREATE ORDER

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)

    public CustomerOrder createOrder(

        @Valid @RequestBody OrderRequest request

    ) {

        return orderService.createOrder(request);

    }


    // GET ALL ORDERS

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


    // GET SINGLE ORDER

    @GetMapping("/{id}")

    public CustomerOrder getOrder(

        @PathVariable("id") Long id

    ) {

        return orderService.getOrder(id);

    }


    // UPDATE ORDER STATUS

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

        @NotNull
        OrderStatus status

    ) {}

}

