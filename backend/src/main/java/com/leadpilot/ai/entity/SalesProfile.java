package com.leadpilot.ai.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "sales_profiles")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SalesProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String businessCategory; // e.g., "Website Agency", "AI Automation"

    @Column(columnDefinition = "TEXT", nullable = false)
    private String profileData; // JSON string of answers e.g. {"yearsOfExperience": "5", "portfolioUrl": "..."}

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
