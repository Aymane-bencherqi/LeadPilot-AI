package com.leadpilot.ai.repository;

import com.leadpilot.ai.entity.LeadAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeadAnalysisRepository extends JpaRepository<LeadAnalysis, Long> {
    List<LeadAnalysis> findByUserIdOrderByCreatedAtDesc(Long userId);
}
