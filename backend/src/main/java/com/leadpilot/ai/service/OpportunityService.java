package com.leadpilot.ai.service;

import com.leadpilot.ai.entity.Lead;
import com.leadpilot.ai.entity.LeadAnalysis;
import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.repository.OpportunityRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class OpportunityService {

    private final OpportunityRepository opportunityRepository;

    public Opportunity createFromAnalysis(User user, Lead lead, LeadAnalysis analysis) {
        log.info("Creating new Opportunity from analysis for lead: {}", lead.getCompanyName());
        
        Opportunity opportunity = Opportunity.builder()
                .user(user)
                .lead(lead)
                .leadAnalysis(analysis)
                .stage(Opportunity.OpportunityStage.ANALYZED)
                .estimatedValue(0.0) // Can be updated by user later
                .revenuePotential("Unknown") // Ideally extracted from analysis JSON
                .closingDifficulty("Unknown") // Ideally extracted from analysis JSON
                .build();
                
        return opportunityRepository.save(opportunity);
    }

    public List<Opportunity> getOpportunitiesForUser(User user) {
        return opportunityRepository.findByUserOrderByUpdatedAtDesc(user);
    }

    public Opportunity getOpportunity(User user, Long opportunityId) {
        Opportunity opp = opportunityRepository.findById(opportunityId)
                .orElseThrow(() -> new RuntimeException("Opportunity not found"));
        
        if (!opp.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized to access this opportunity");
        }
        
        return opp;
    }

    public Opportunity updateStage(User user, Long opportunityId, String newStage) {
        Opportunity opp = getOpportunity(user, opportunityId);
        
        try {
            Opportunity.OpportunityStage stage = Opportunity.OpportunityStage.valueOf(newStage);
            opp.setStage(stage);
            opp.setLastContactDate(LocalDateTime.now());
            return opportunityRepository.save(opp);
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid stage: " + newStage);
        }
    }

    public Opportunity updateValue(User user, Long opportunityId, Double estimatedValue) {
        Opportunity opp = getOpportunity(user, opportunityId);
        opp.setEstimatedValue(estimatedValue);
        return opportunityRepository.save(opp);
    }
}
