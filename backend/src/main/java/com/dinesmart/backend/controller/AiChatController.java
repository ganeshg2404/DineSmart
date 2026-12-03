
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.AiChatRequest;
import com.dinesmart.backend.service.AiChatService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiChatController {

    private final AiChatService service;

    public AiChatController(
            AiChatService service) {

        this.service = service;
    }

    @PostMapping("/chat/{restaurantId}")
    public Map<String, Object> chat(

            @PathVariable Long restaurantId,

            @Valid @RequestBody AiChatRequest request) {

        return service.chat(
            restaurantId,
            request.message()
        );
    }

    @PostMapping("/demo")
    public Map<String, Object> demoChat(

            @Valid @RequestBody AiChatRequest request) {

        return service.demoChat(
            request.message()
        );
    }
}
