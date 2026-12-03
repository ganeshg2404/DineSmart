
package com.dinesmart.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "restaurants")
public class RestaurantEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(length = 500)
    private String description;

    @Column(nullable = false, length = 100)
    private String city;

    @Column(length = 150)
    private String cuisine;

    @Column(nullable = false)
    private boolean open;
    /* ==========================================
   RESTAURANT OWNER RELATIONSHIP
========================================== */

@OneToOne(fetch = FetchType.LAZY)
@JoinColumn(
    name = "owner_id",
    unique = true,
    nullable = true
)
private UserEntity owner;


    public RestaurantEntity() {
    }


    public RestaurantEntity(
        String name,
        String description,
        String city,
        String cuisine,
        boolean open
    ) {

        this.name = name;
        this.description = description;
        this.city = city;
        this.cuisine = cuisine;
        this.open = open;

    }


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }


    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }


    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }


    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }


    public String getCuisine() {
        return cuisine;
    }

    public void setCuisine(String cuisine) {
        this.cuisine = cuisine;
    }


    public boolean isOpen() {
        return open;
    }

    public void setOpen(boolean open) {
        this.open = open;
    }

    public UserEntity getOwner() {
    return owner;
}

public void setOwner(UserEntity owner) {
    this.owner = owner;
}

}
