package com.leadpilot.ai.service;

import com.leadpilot.ai.entity.Lead;
import com.leadpilot.ai.entity.LeadAnalysis;
import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.repository.OpportunityRepository;
import com.leadpilot.ai.repository.LeadAnalysisRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.leadpilot.ai.dto.GeminiResponseDTO;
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
    private final LeadAnalysisRepository leadAnalysisRepository;
    private final GeminiService geminiService;
    private final ObjectMapper objectMapper;

    public Opportunity createFromAnalysis(User user, Lead lead, LeadAnalysis analysis) {
        log.info("Creating or updating Opportunity from analysis for lead: {}", lead.getCompanyName());
        
        Opportunity opportunity = opportunityRepository.findByUserAndLead(user, lead)
                .orElseGet(() -> Opportunity.builder()
                        .user(user)
                        .lead(lead)
                        .stage(Opportunity.OpportunityStage.ANALYZED)
                        .estimatedValue(0.0) // Can be updated by user later
                        .revenuePotential("Unknown") // Ideally extracted from analysis JSON
                        .closingDifficulty("Unknown") // Ideally extracted from analysis JSON
                        .completedMissionsJson("[]")
                        .build());
        
        opportunity.setLeadAnalysis(analysis);
        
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

    public Opportunity generateAssetForSingleMission(User user, Long opportunityId, GeminiResponseDTO.Mission currentMission) {
        Opportunity opp = getOpportunity(user, opportunityId);
        LeadAnalysis analysis = opp.getLeadAnalysis();
        if (analysis == null) throw new RuntimeException("No analysis available");

        try {
            GeminiResponseDTO dto = objectMapper.readValue(analysis.getRawAnalysisJson(), GeminiResponseDTO.class);
            if (dto.getDealProgressionEngine() == null || dto.getDealProgressionEngine().getNextMission() == null) {
                throw new RuntimeException("No mission available");
            }
            
            GeminiResponseDTO.Mission step = dto.getDealProgressionEngine().getNextMission();

            // Call Gemini to generate the asset content
            String generatedContent = geminiService.generateMissionAsset(user, opp, step);
            step.setAssetContent(generatedContent);

            // Save the updated JSON back to the database
            String updatedJson = objectMapper.writeValueAsString(dto);
            analysis.setRawAnalysisJson(updatedJson);
            leadAnalysisRepository.save(analysis);

            return opp;
        } catch (Exception e) {
            log.error("Failed to generate asset for mission", e);
            throw new RuntimeException("Failed to generate asset", e);
        }
    }
}
