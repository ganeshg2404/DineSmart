
package com.dinesmart.backend.controller;

import com.dinesmart.backend.model.ContactRequest;
import com.dinesmart.backend.model.ContactEnquiry;
import com.dinesmart.backend.service.ContactService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController

@RequestMapping("/api/contact")

@CrossOrigin(origins = {
    "http://localhost:5500",
    "http://127.0.0.1:5500"
})

public class ContactController {

    private final ContactService contactService;


    public ContactController(
        ContactService contactService
    ) {

        this.contactService = contactService;

    }


    // RECEIVE CONTACT ENQUIRY

    @PostMapping

    @ResponseStatus(HttpStatus.CREATED)

    public Map<String, Object> submitEnquiry(

        @Valid @RequestBody ContactRequest request

    ) {

        ContactEnquiry enquiry =
            contactService.createEnquiry(request);


        return Map.of(

            "success", true,

            "enquiryId", enquiry.id(),

            "status", enquiry.status(),

            "message",
            "Your enquiry has been submitted successfully!"

        );

    }

}
