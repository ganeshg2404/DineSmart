
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.OrderRequest;
import com.dinesmart.backend.service.CustomerOrderingService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/customer/restaurants")
public class CustomerOrderingController {

    private final CustomerOrderingService service;

    public CustomerOrderingController(
            CustomerOrderingService service) {

        this.service = service;
    }

    @GetMapping("/{restaurantId}/menu")
    public Map<String, Object> getMenu(
            @PathVariable Long restaurantId) {

        return service.getMenu(restaurantId);
    }

    @PostMapping("/{restaurantId}/orders")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> placeOrder(
            @PathVariable Long restaurantId,
            @Valid @RequestBody OrderRequest request) {

        return service.placeOrder(
            restaurantId, request
        );
    }
}
