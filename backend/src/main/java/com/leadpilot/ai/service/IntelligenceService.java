package com.leadpilot.ai.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.leadpilot.ai.dto.IntelligenceInsightDTO;
import com.leadpilot.ai.dto.OutcomeDTO;
import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.OutcomeRecord;
import com.leadpilot.ai.repository.OutcomeRecordRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.annotation.PostConstruct;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class IntelligenceService {

    private final OutcomeRecordRepository outcomeRecordRepository;
    private final GeminiService geminiService; // Will use later for dynamic generation
    
    // Seed some initial data if the DB is empty
    @PostConstruct
    public void seedInitialData() {
        if (outcomeRecordRepository.count() == 0) {
            log.info("Seeding initial Intelligence Network data...");
            String[] industries = {"Software", "Marketing Agency", "Boutique Gym", "Local Restaurant", "SEO Agency"};
            String[] channels = {"Email", "LinkedIn", "Instagram", "WhatsApp"};
            String[] stages = {"WON", "LOST", "REPLIED"};
            
            for (int i = 0; i < 50; i++) {
                outcomeRecordRepository.save(OutcomeRecord.builder()
                        .industry(industries[i % industries.length])
                        .serviceOffered("Consulting")
                        .dealValue(1000.0 + (i * 100))
                        .primaryChannel(channels[i % channels.length])
                        .stageReached(stages[i % stages.length])
                        .daysToClose(5 + (i % 10))
                        .reasonLost(i % 3 == 0 ? "Too expensive" : "Ghosted")
                        .build());
            }
        }
    }

    @Transactional
    public void recordOutcome(Opportunity opp, OutcomeDTO dto) {
        OutcomeRecord record = OutcomeRecord.builder()
                .industry(opp.getLead().getIndustry())
                .serviceOffered(dto.getServiceOffered())
                .dealValue(dto.getDealValue())
                .reasonLost(dto.getReasonLost())
                .primaryChannel(dto.getPrimaryChannel())
                .stageReached(dto.getStageReached())
                .daysToClose(dto.getDaysToClose())
                .build();
                
        outcomeRecordRepository.save(record);
        log.info("Anonymously recorded outcome for industry: {}", opp.getLead().getIndustry());
    }

    public IntelligenceInsightDTO getInsights(String industry) {
        long count = outcomeRecordRepository.countByIndustry(industry);
        
        if (count < 5) {
            return IntelligenceInsightDTO.builder()
                    .insufficientData(true)
                    .build();
        }
        
        // For now, we simulate the Gemini analysis of the anonymous records
        // In a full implementation, we would fetch the list of OutcomeRecords, convert to a prompt,
        // and ask Gemini to extract the common patterns.
        
        String confidence = count > 20 ? "High" : (count > 10 ? "Medium" : "Low");
        
        return IntelligenceInsightDTO.builder()
                .insufficientData(false)
                .confidenceLevel(confidence)
                .totalRecords(count)
                .serviceBenchmark("Historically, services similar to yours receive stronger engagement from " + industry + " when packaged as a low-risk pilot.")
                .channelRecommendation("Businesses similar to this one were more likely to respond via LinkedIn than cold email.")
                .commonObjections(List.of("Too expensive", "Already have a supplier", "Need more time"))
                .followUpPattern("Average follow-up timing among successful users is 4-6 days. Users often received better responses when following up within one week.")
                .successInsights(List.of(
                    "Users frequently started conversations by offering a free audit.",
                    "Personalized mockups often generated higher engagement.",
                    "Visual examples typically performed better than long introductory emails."
                ))
                .build();
    }
}
