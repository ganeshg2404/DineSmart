package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.MenuItemEntity;
import com.dinesmart.backend.model.MenuItem;
import com.dinesmart.backend.repository.MenuItemRepository;

import jakarta.annotation.PostConstruct;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;

@Service
@Transactional
public class MenuService {

    private final MenuItemRepository repository;

    public MenuService(MenuItemRepository repository) {
        this.repository = repository;
    }

    @PostConstruct
    public void initializeMenu() {

        if (repository.findByRestaurantIsNull().isEmpty()) {

            repository.saveAll(List.of(

                new MenuItemEntity(
                    "Margherita Pizza",
                    "Classic cheese pizza",
                    new BigDecimal("199"),
                    "Pizza", true, true
                ),

                new MenuItemEntity(
                    "Paneer Tikka",
                    "Grilled paneer with spices",
                    new BigDecimal("179"),
                    "Starters", true, true
                ),

                new MenuItemEntity(
                    "Chicken Biryani",
                    "Aromatic rice with chicken",
                    new BigDecimal("249"),
                    "Main Course", false, true
                ),

                new MenuItemEntity(
                    "Veg Burger",
                    "Fresh vegetable burger",
                    new BigDecimal("129"),
                    "Burger", true, true
                ),

                new MenuItemEntity(
                    "Cold Coffee",
                    "Chilled creamy coffee",
                    new BigDecimal("99"),
                    "Beverages", true, true
                ),

                new MenuItemEntity(
                    "Chocolate Brownie",
                    "Rich chocolate dessert",
                    new BigDecimal("149"),
                    "Desserts", true, true
                )
            ));
        }
    }

    @Transactional(readOnly = true)
    public List<MenuItem> getAllItems() {

        return repository.findByRestaurantIsNull()
                .stream()
                .map(this::convertToModel)
                .toList();
    }

    private MenuItemEntity findEntity(Long id) {

        return repository
                .findByIdAndRestaurantIsNull(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Menu item not found"
                    )
                );
    }

    @Transactional(readOnly = true)
    public MenuItem getItemById(Long id) {
        return convertToModel(findEntity(id));
    }

    public MenuItem addItem(MenuItem item) {

        MenuItemEntity entity = new MenuItemEntity(
                item.name(),
                item.description(),
                item.price(),
                item.category(),
                item.vegetarian(),
                item.available()
        );

        return convertToModel(repository.save(entity));
    }

    public MenuItem updateItem(Long id, MenuItem item) {

        MenuItemEntity entity = findEntity(id);

        entity.setName(item.name());
        entity.setDescription(item.description());
        entity.setPrice(item.price());
        entity.setCategory(item.category());
        entity.setVegetarian(item.vegetarian());
        entity.setAvailable(item.available());

        return convertToModel(repository.save(entity));
    }

    public void deleteItem(Long id) {
        repository.delete(findEntity(id));
    }

    @Transactional(readOnly = true)
    public List<MenuItem> filterItems(
            String search,
            String category,
            Boolean vegetarian,
            BigDecimal maxPrice) {

        return getAllItems()
                .stream()

                .filter(item ->
                    search == null ||
                    search.isBlank() ||
                    item.name().toLowerCase(Locale.ROOT)
                        .contains(
                            search.toLowerCase(Locale.ROOT)
                        ) ||
                    item.description()
                        .toLowerCase(Locale.ROOT)
                        .contains(
                            search.toLowerCase(Locale.ROOT)
                        )
                )

                .filter(item ->
                    category == null ||
                    category.isBlank() ||
                    item.category()
                        .equalsIgnoreCase(category)
                )

                .filter(item ->
                    vegetarian == null ||
                    item.vegetarian() == vegetarian
                )

                .filter(item ->
                    maxPrice == null ||
                    item.price().compareTo(maxPrice) <= 0
                )

                .toList();
    }

    @Transactional(readOnly = true)
    public List<String> getCategories() {

        return getAllItems()
                .stream()
                .map(MenuItem::category)
                .distinct()
                .sorted()
                .toList();
    }

    private MenuItem convertToModel(MenuItemEntity entity) {

        return new MenuItem(
                entity.getId(),
                entity.getName(),
                entity.getDescription(),
                entity.getPrice(),
                entity.getCategory(),
                entity.isVegetarian(),
                entity.isAvailable()
        );
    }
}