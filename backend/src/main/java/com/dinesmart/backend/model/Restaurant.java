
package com.dinesmart.backend.model;

public record Restaurant(

    Long id,

    String name,

    String description,

    String city,

    String cuisine,

    boolean open

) {}

