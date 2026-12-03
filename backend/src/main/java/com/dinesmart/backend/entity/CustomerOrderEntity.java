
package com.dinesmart.backend.entity;

import com.dinesmart.backend.model.OrderStatus;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "customer_orders")
public class CustomerOrderEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private int tableNumber;

    @ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "restaurant_id")
private RestaurantEntity restaurant;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal total;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private OrderStatus status;

    @Column(nullable = false)
    private Instant createdAt;

    @OneToMany(
        mappedBy = "order",
        cascade = CascadeType.ALL,
        orphanRemoval = true
    )
    @OrderBy("id ASC")
    private List<OrderItemEntity> items =
        new ArrayList<>();

    public CustomerOrderEntity() {
    }

    public CustomerOrderEntity(int tableNumber) {

        this.tableNumber = tableNumber;
        this.total = BigDecimal.ZERO;
        this.status = OrderStatus.NEW;
        this.createdAt = Instant.now();

    }

    public void addItem(OrderItemEntity item) {

        items.add(item);
        item.setOrder(this);

        total = total.add(item.getSubtotal());

    }

    public Long getId() {
        return id;
    }

    public int getTableNumber() {
        return tableNumber;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public List<OrderItemEntity> getItems() {
        return items;
    }
    public RestaurantEntity getRestaurant() {
    return restaurant;
}

public void setRestaurant(RestaurantEntity restaurant) {
    this.restaurant = restaurant;
}

}

