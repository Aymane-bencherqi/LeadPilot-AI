package com.leadpilot.ai.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.time.LocalDateTime;

@Entity
@Table(name = "opportunities")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Opportunity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lead_id", nullable = false)
    private Lead lead;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "analysis_id", nullable = true)
    private LeadAnalysis leadAnalysis;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OpportunityStage stage;

    private Double estimatedValue;
    private String revenuePotential; // Very High, High, Medium, Low
    private String closingDifficulty; // Easy, Medium, Hard
    
    @Column(columnDefinition = "TEXT")
    private String completedMissionsJson; // JSON array of completed missions

    private LocalDateTime lastContactDate;
    private LocalDateTime nextFollowUpDate;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    public enum OpportunityStage {
        ANALYZED,
        CONTACT_PLANNED,
        CONTACTED,
        REPLIED,
        MEETING_SCHEDULED,
        PROPOSAL_SENT,
        NEGOTIATION,
        WON,
        LOST
    }
}
