package com.leadpilot.ai.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "leads")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Lead {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String companyName;
    private String website;
    private String city;
    private String industry;
    
    @Column(length = 1000)
    private String shortDescription;
}
