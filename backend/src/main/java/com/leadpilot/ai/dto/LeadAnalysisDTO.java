package com.leadpilot.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class LeadAnalysisDTO {
    private Long id;
    private Long opportunityId;
    private LeadDTO lead;
    private GeminiResponseDTO analysisData;
    private LocalDateTime createdAt;
}
