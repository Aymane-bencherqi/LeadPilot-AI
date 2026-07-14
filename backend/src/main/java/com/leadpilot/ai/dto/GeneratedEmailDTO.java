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
public class GeneratedEmailDTO {
    private Long id;
    private String subject;
    private String emailBody;
    private LocalDateTime createdAt;
}
