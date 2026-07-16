package com.leadpilot.ai.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "outcome_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OutcomeRecord {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Anonymous data only - no references to User or Lead
    
    @Column(nullable = false)
    private String industry;
    
    private String serviceOffered;
    
    private Double dealValue;
    
    @Column(length = 1000)
    private String reasonLost;
    
    private String primaryChannel;
    
    @Column(nullable = false)
    private String stageReached; // WON, LOST, REPLIED
    
    private Integer daysToClose;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}
