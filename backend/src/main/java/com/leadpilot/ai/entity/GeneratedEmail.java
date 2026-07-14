package com.leadpilot.ai.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "generated_emails")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GeneratedEmail {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lead_analysis_id", nullable = false)
    private LeadAnalysis leadAnalysis;

    private String subject;

    @Column(columnDefinition = "TEXT")
    private String emailBody;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}
