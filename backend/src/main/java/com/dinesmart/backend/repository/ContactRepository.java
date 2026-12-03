
package com.dinesmart.backend.repository;

import com.dinesmart.backend.entity.ContactEnquiryEntity;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactRepository
    extends JpaRepository<ContactEnquiryEntity, Long> {

}
