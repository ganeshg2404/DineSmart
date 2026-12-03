
package com.dinesmart.backend.model;

import java.math.BigDecimal;

public record OrderLine(

    Long menuItemId,

    String name,

    BigDecimal price,

    int quantity,

    BigDecimal subtotal

) {}
