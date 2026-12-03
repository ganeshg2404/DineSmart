
package com.dinesmart.backend.service;

import com.dinesmart.backend.entity.ContactEnquiryEntity;

import com.dinesmart.backend.model.ContactRequest;
import com.dinesmart.backend.model.ContactEnquiry;

import com.dinesmart.backend.repository.ContactRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class ContactService {

    private final ContactRepository contactRepository;

    public ContactService(
        ContactRepository contactRepository
    ) {

        this.contactRepository = contactRepository;

    }

    // CREATE NEW ENQUIRY

    public ContactEnquiry createEnquiry(
        ContactRequest request
    ) {

        ContactEnquiryEntity entity =
            new ContactEnquiryEntity(

                request.fullName().trim(),

                request.restaurantName().trim(),

                request.email().trim(),

                request.phone() == null
                    ? ""
                    : request.phone().trim(),

                request.subject(),

                request.message().trim()

            );

        ContactEnquiryEntity savedEnquiry =
            contactRepository.save(entity);

        return convertToModel(savedEnquiry);

    }

    // CONVERT ENTITY TO API MODEL

    private ContactEnquiry convertToModel(
        ContactEnquiryEntity entity
    ) {

        return new ContactEnquiry(

            "DS-" + (1000L + entity.getId()),

            entity.getFullName(),

            entity.getRestaurantName(),

            entity.getEmail(),

            entity.getPhone(),

            entity.getSubject(),

            entity.getMessage(),

            entity.getStatus(),

            entity.getCreatedAt()

        );

    }

}
