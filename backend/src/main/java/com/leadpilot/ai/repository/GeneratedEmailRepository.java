package com.leadpilot.ai.repository;

import com.leadpilot.ai.entity.GeneratedEmail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GeneratedEmailRepository extends JpaRepository<GeneratedEmail, Long> {
    List<GeneratedEmail> findByLeadAnalysisId(Long leadAnalysisId);
}
