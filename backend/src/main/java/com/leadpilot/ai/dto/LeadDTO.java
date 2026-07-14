package com.leadpilot.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class LeadDTO {
    private Long id;
    private String companyName;
    private String website;
    private String city;
    private String industry;
    private String shortDescription;
    private String userService;
}
