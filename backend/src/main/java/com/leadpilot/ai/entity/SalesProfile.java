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

    // === NEW: Rich Career Profile Fields ===
    @Column(columnDefinition = "TEXT")
    private String bio; // Short personal bio or pitch

    @Column
    private Integer yearsExperience;

    @Column(columnDefinition = "TEXT")
    private String skills; // Comma-separated or JSON list: "React, Node.js, SEO"

    @Column
    private String githubUrl;

    @Column
    private String gitlabUrl;

    @Column
    private String portfolioUrl;

    @Column
    private String linkedinUrl;

    @Column(columnDefinition = "TEXT")
    private String cvText; // Pasted CV or resume content

    @Column(columnDefinition = "TEXT")
    private String notableProjects; // Past project descriptions + results

    @Column(columnDefinition = "TEXT")
    private String targetMarket; // What type of clients they target

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
