package com.leadpilot.ai.repository;

import com.leadpilot.ai.entity.SalesProfile;
import com.leadpilot.ai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SalesProfileRepository extends JpaRepository<SalesProfile, Long> {
    Optional<SalesProfile> findByUser(User user);
}
