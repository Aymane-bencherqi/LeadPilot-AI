package com.leadpilot.ai.service;

import com.leadpilot.ai.dto.GeneratedEmailDTO;
import com.leadpilot.ai.dto.GeminiResponseDTO;
import com.leadpilot.ai.dto.LeadAnalysisDTO;
import com.leadpilot.ai.dto.LeadDTO;
import com.leadpilot.ai.entity.GeneratedEmail;
import com.leadpilot.ai.entity.Lead;
import com.leadpilot.ai.entity.LeadAnalysis;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.repository.GeneratedEmailRepository;
import com.leadpilot.ai.repository.LeadAnalysisRepository;
import com.leadpilot.ai.repository.LeadRepository;
import com.leadpilot.ai.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class LeadService {

    private final LeadProvider leadProvider;
    private final GeminiService geminiService;
    private final LeadRepository leadRepository;
    private final LeadAnalysisRepository leadAnalysisRepository;
    private final GeneratedEmailRepository generatedEmailRepository;
    private final UserRepository userRepository;
    private final OpportunityService opportunityService;
    private final ObjectMapper objectMapper;

    public List<LeadDTO> searchLeads(String product, String industry, String location) {
        return leadProvider.searchLeads(product, industry, location);
    }

    @Transactional
    public LeadAnalysisDTO analyzeLead(String userEmail, LeadDTO leadDTO) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        
        Lead lead = leadRepository.findByWebsite(leadDTO.getWebsite())
                .orElseGet(() -> leadRepository.save(Lead.builder()
                        .companyName(leadDTO.getCompanyName())
                        .website(leadDTO.getWebsite())
                        .city(leadDTO.getCity())
                        .industry(leadDTO.getIndustry())
                        .shortDescription(leadDTO.getShortDescription())
                        .build()));

        com.leadpilot.ai.entity.Opportunity existingOpp = opportunityService.getOpportunitiesForUser(user).stream()
                .filter(o -> o.getLead().getId().equals(lead.getId()))
                .findFirst()
                .orElse(null);

        GeminiResponseDTO responseDTO = geminiService.analyzeAndGenerateEmail(user, leadDTO, existingOpp);

        String analysisJson = "{}";
        try {
            analysisJson = objectMapper.writeValueAsString(responseDTO);
        } catch (Exception e) {
            log.error("Failed to serialize GeminiResponseDTO", e);
        }
        
        log.info("SAVING JSON: {}", analysisJson.substring(0, Math.min(analysisJson.length(), 1000)));

        LeadAnalysis analysis = LeadAnalysis.builder()
                .user(user)
                .lead(lead)
                .rawAnalysisJson(analysisJson)
                .build();
        
        analysis = leadAnalysisRepository.save(analysis);

        // Auto-create Opportunity in pipeline
        com.leadpilot.ai.entity.Opportunity opportunity = opportunityService.createFromAnalysis(user, lead, analysis);

        if (responseDTO.getOutreachKit() != null && responseDTO.getOutreachKit().getColdEmail() != null) {
            GeneratedEmail generatedEmail = GeneratedEmail.builder()
                    .leadAnalysis(analysis)
                    .subject("Cold Outreach")
                    .emailBody(responseDTO.getOutreachKit().getColdEmail())
                    .build();
            generatedEmailRepository.save(generatedEmail);
        }

        return LeadAnalysisDTO.builder()
                .id(analysis.getId())
                .opportunityId(opportunity.getId())
                .lead(leadDTO)
                .analysisData(responseDTO)
                .build();
    }

    @Transactional(readOnly = true)
    public GeneratedEmailDTO generateEmail(Long analysisId) {
        LeadAnalysis analysis = leadAnalysisRepository.findById(analysisId).orElseThrow();
        GeneratedEmail email = generatedEmailRepository.findByLeadAnalysisId(analysisId).stream().findFirst().orElseThrow();

        return GeneratedEmailDTO.builder()
                .id(email.getId())
                .subject(email.getSubject())
                .emailBody(email.getEmailBody())
                .build();
    }

    public List<LeadAnalysisDTO> getHistory(String userEmail) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        return leadAnalysisRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream().map(a -> {
                    GeminiResponseDTO data = null;
                    try {
                        data = objectMapper.readValue(a.getRawAnalysisJson(), GeminiResponseDTO.class);
                    } catch (Exception e) {
                        log.error("Failed to deserialize rawAnalysisJson", e);
                    }
                    return LeadAnalysisDTO.builder()
                        .id(a.getId())
                        .lead(LeadDTO.builder()
                                .companyName(a.getLead().getCompanyName())
                                .industry(a.getLead().getIndustry())
                                .build())
                        .analysisData(data)
                        .createdAt(a.getCreatedAt())
                        .build();
                })
                .collect(Collectors.toList());
    }

    public LeadAnalysisDTO getAnalysis(Long analysisId, String userEmail) {
        User user = userRepository.findByEmail(userEmail).orElseThrow();
        LeadAnalysis a = leadAnalysisRepository.findById(analysisId).orElseThrow();
        if (!a.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized");
        }
        
        GeminiResponseDTO data = null;
        try {
            data = objectMapper.readValue(a.getRawAnalysisJson(), GeminiResponseDTO.class);
        } catch (Exception e) {
            log.error("Failed to deserialize rawAnalysisJson", e);
        }
        
        return LeadAnalysisDTO.builder()
            .id(a.getId())
            .lead(LeadDTO.builder()
                    .companyName(a.getLead().getCompanyName())
                    .industry(a.getLead().getIndustry())
                    .website(a.getLead().getWebsite())
                    .city(a.getLead().getCity())
                    .build())
            .analysisData(data)
            .createdAt(a.getCreatedAt())
            .build();
    }
}
