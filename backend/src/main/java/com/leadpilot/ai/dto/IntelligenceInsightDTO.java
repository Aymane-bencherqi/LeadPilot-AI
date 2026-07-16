package com.leadpilot.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class IntelligenceInsightDTO {
    private boolean insufficientData;
    private String confidenceLevel; // Low, Medium, High
    private long totalRecords;
    
    private String serviceBenchmark;
    private String channelRecommendation;
    private List<String> commonObjections;
    private String followUpPattern;
    private List<String> successInsights;
}
