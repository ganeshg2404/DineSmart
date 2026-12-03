package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.MenuItemEntity;
import com.dinesmart.backend.entity.RestaurantEntity;
import com.dinesmart.backend.model.MenuItem;
import com.dinesmart.backend.repository.MenuItemRepository;
import com.dinesmart.backend.repository.RestaurantRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class OwnerMenuService {

    private final MenuItemRepository menuRepository;

    private final RestaurantRepository restaurantRepository;

    private final OwnerRestaurantService ownerRestaurantService;

    public OwnerMenuService(
            MenuItemRepository menuRepository,
            RestaurantRepository restaurantRepository,
            OwnerRestaurantService ownerRestaurantService) {

        this.menuRepository = menuRepository;
        this.restaurantRepository = restaurantRepository;
        this.ownerRestaurantService = ownerRestaurantService;
    }

    private Long getRestaurantId(String email) {

        return ownerRestaurantService
                .getMyRestaurant(email)
                .restaurantId();
    }

    private MenuItemEntity findItem(String email, Long id) {

        return menuRepository
                .findByIdAndRestaurant_Id(
                    id, getRestaurantId(email)
                )
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Menu item not found"
                    )
                );
    }

    @Transactional(readOnly = true)
    public List<MenuItem> getItems(String email) {

        return menuRepository
                .findByRestaurant_Id(getRestaurantId(email))
                .stream()
                .map(this::convert)
                .toList();
    }

    public MenuItem addItem(String email, MenuItem item) {

        RestaurantEntity restaurant = restaurantRepository
                .findById(getRestaurantId(email))
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND
                    )
                );

        MenuItemEntity entity = new MenuItemEntity();

        applyChanges(entity, item);

        entity.setRestaurant(restaurant);

        return convert(menuRepository.saveAndFlush(entity));
    }

    public MenuItem updateItem(
            String email, Long id, MenuItem item) {

        MenuItemEntity entity = findItem(email, id);

        applyChanges(entity, item);

        return convert(menuRepository.saveAndFlush(entity));
    }

    public void deleteItem(String email, Long id) {

        menuRepository.delete(findItem(email, id));
    }

    private void applyChanges(
            MenuItemEntity entity, MenuItem item) {

        if (item.price().compareTo(
                new BigDecimal("99999999.99")) > 0 ||
                item.price().stripTrailingZeros().scale() > 2) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid menu price"
            );
        }

        entity.setName(item.name().trim());
        entity.setDescription(item.description().trim());
        entity.setPrice(item.price());
        entity.setCategory(item.category().trim());
        entity.setVegetarian(item.vegetarian());
        entity.setAvailable(item.available());
    }

    private MenuItem convert(MenuItemEntity entity) {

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