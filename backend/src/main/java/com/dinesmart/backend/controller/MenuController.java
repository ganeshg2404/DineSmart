
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.MenuItem;
import com.dinesmart.backend.service.MenuService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController

@RequestMapping("/api/menu")

@CrossOrigin(origins = {
    "http://localhost:5500",
    "http://127.0.0.1:5500"
})

public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService) {

        this.menuService = menuService;

    }


    // GET ALL FOOD ITEMS

    @GetMapping
    public List<MenuItem> getMenu(

        @RequestParam(name = "search", required = false)
        String search,

        @RequestParam(name = "category", required = false)
        String category,

        @RequestParam(name = "vegetarian", required = false)
        Boolean vegetarian,

        @RequestParam(name = "maxPrice", required = false)
        BigDecimal maxPrice

    ) {

        return menuService.filterItems(
            search,
            category,
            vegetarian,
            maxPrice
        );

    }


    // GET SINGLE FOOD ITEM

    @GetMapping("/{id}")
    public MenuItem getMenuItem(
        @PathVariable("id") Long id
    ) {

        return menuService.getItemById(id);

    }


    // ADD NEW FOOD ITEM

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MenuItem addMenuItem(

        @Valid @RequestBody MenuItem item

    ) {

        return menuService.addItem(item);

    }


    // UPDATE FOOD ITEM

    @PutMapping("/{id}")
    public MenuItem updateMenuItem(

        @PathVariable("id") Long id,

        @Valid @RequestBody MenuItem item

    ) {

        return menuService.updateItem(id, item);

    }


    // DELETE FOOD ITEM

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMenuItem(
        @PathVariable("id") Long id
    ) {

        menuService.deleteItem(id);

    }


    // GET FOOD CATEGORIES

    @GetMapping("/categories")
    public List<String> getCategories() {

        return menuService.getCategories();

    }

}
