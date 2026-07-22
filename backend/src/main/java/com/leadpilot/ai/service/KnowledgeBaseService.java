package com.leadpilot.ai.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class KnowledgeBaseService {

    private final Map<String, String> proprietaryData = new HashMap<>();

    public KnowledgeBaseService() {
        // Mock proprietary RAG data based on industry
        proprietaryData.put("Dental", "Proprietary Data: Dental clinics in this region convert 45% higher when offered an SMS-based booking chatbot compared to website forms. Case Study (Dr. Smith): Replaced static form with SMS bot, increased booked appointments by 12 per month. Pricing Model: Setup $1500, Retainer $300/mo.");
        proprietaryData.put("Real Estate", "Proprietary Data: Real estate agencies see a 60% increase in lead qualification when using WhatsApp automation. Case Study (Luxury Homes): Implemented WhatsApp qualifier, saved 15 hours/week of agent time. Pricing Model: Setup $2000, Retainer $500/mo.");
        proprietaryData.put("Fitness", "Proprietary Data: Gyms and fitness centers benefit most from missed-call text back systems. Case Study (Iron Gym): Captured 20 missed calls per week, converting 5 into new memberships. Pricing Model: Setup $500, Retainer $150/mo.");
    }

    public String getIndustryInsights(String industry) {
        if (industry == null || industry.isBlank()) return "No specific proprietary data available for this industry.";
        
        for (Map.Entry<String, String> entry : proprietaryData.entrySet()) {
            if (industry.toLowerCase().contains(entry.getKey().toLowerCase())) {
                return entry.getValue();
            }
        }
        return "Proprietary Data: General local businesses convert 30% higher when implementing conversational AI over static contact forms. Standard Pricing: Setup $1000, Retainer $250/mo.";
    }
}
