package com.leadpilot.ai.repository;

import com.leadpilot.ai.entity.OutcomeRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OutcomeRecordRepository extends JpaRepository<OutcomeRecord, Long> {
    List<OutcomeRecord> findByIndustry(String industry);
    long countByIndustry(String industry);
}
