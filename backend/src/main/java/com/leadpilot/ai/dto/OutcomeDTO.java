package com.leadpilot.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OutcomeDTO {
    private String serviceOffered;
    private Double dealValue;
    private String reasonLost;
    private String primaryChannel;
    private Integer daysToClose;
    private String stageReached;
}
