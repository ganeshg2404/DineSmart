
package com.dinesmart.backend.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AiChatRequest(

    @NotBlank(message = "Message is required")

    @Size(
        max = 500,
        message = "Message is too long"
    )

    String message

) {
}
