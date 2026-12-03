package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.MenuItem;
import com.dinesmart.backend.service.OwnerMenuService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/owner/menu")
public class OwnerMenuController {

    private final OwnerMenuService service;

    public OwnerMenuController(OwnerMenuService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<MenuItem>> getItems(
            Authentication authentication) {

        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .body(service.getItems(
                    authentication.getName()
                ));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MenuItem addItem(
            Authentication authentication,
            @Valid @RequestBody MenuItem item) {

        return service.addItem(
                authentication.getName(), item
        );
    }

    @PutMapping("/{id}")
    public MenuItem updateItem(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody MenuItem item) {

        return service.updateItem(
                authentication.getName(), id, item
        );
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteItem(
            Authentication authentication,
            @PathVariable Long id) {

        service.deleteItem(
                authentication.getName(), id
        );
    }
}