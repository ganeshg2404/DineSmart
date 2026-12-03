
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.CustomerOrder;
import com.dinesmart.backend.model.OrderStatus;
import com.dinesmart.backend.service.OwnerOrderService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/owner/orders")
public class OwnerOrderController {

    private final OwnerOrderService service;

    public OwnerOrderController(
            OwnerOrderService service) {

        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<CustomerOrder>> getOrders(
            Authentication authentication) {

        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(service.getOrders(
                    authentication.getName()
                ));
    }

    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> getStatistics(
            Authentication authentication) {

        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(service.getStatistics(
                    authentication.getName()
                ));
    }

    @PatchMapping("/{id}/status")
    public CustomerOrder updateStatus(

            Authentication authentication,

            @PathVariable Long id,

            @Valid @RequestBody StatusRequest request) {

        return service.updateStatus(
            authentication.getName(),
            id,
            request.status()
        );
    }

    public record StatusRequest(
        @NotNull OrderStatus status
    ) {
    }
}
