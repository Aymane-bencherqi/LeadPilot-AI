package com.leadpilot.ai.repository;

import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OpportunityRepository extends JpaRepository<Opportunity, Long> {
    List<Opportunity> findByUserOrderByUpdatedAtDesc(User user);
    List<Opportunity> findByUserAndStageOrderByUpdatedAtDesc(User user, Opportunity.OpportunityStage stage);
    java.util.Optional<Opportunity> findByUserAndLead(User user, com.leadpilot.ai.entity.Lead lead);
}
