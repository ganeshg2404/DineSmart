
package com.dinesmart.backend.model;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record CustomerOrder(

    Long id,

    int tableNumber,

    List<OrderLine> items,

    BigDecimal total,

    OrderStatus status,

    Instant createdAt

) {}
