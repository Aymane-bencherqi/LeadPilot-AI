package com.leadpilot.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class GeminiResponseDTO {
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class SectionConfidence {
        private String level;
        private String reason;
    }

    private SectionConfidence overallConfidence;
    private String missingInformation;
    private List<String> potentialRisks;
    private List<String> evidenceCollected;
    private List<String> competitiveContext;

    private ExecutiveSummary executiveSummary;
    private WhyThisProspect whyThisProspect;
    private ProspectFitScore prospectFitScore;
    
    private DetailedScores detailedScores;
    
    private ContactStrategy contactStrategy;
    private DecisionMaker decisionMaker;
    private List<OpportunityBreakdown> opportunityBreakdown;
    private WebsiteAudit websiteAudit;
    private List<CompetitorSnapshot> competitorSnapshot;
    private OutreachKit outreachKit;
    private List<ObjectionHandling> objectionHandling;
    private FollowUpPlan followUpPlan;
    private MeetingPreparation meetingPreparation;
    private List<ActionPlan> actionPlan;
    
    private List<NextBestAction> nextBestActions;
    private ProbabilityOfWinning probabilityOfWinning;
    private SearchOpportunityEngine searchOpportunityEngine;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ExecutiveSummary {
        private List<String> bulletPoints;
        private boolean worthContacting;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class WhyThisProspect {
        private String matchLevel; // e.g., "★★★★★ Strong Match"
        private List<String> reasons;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ProspectFitScore {
        private SectionConfidence confidence;
        private ScoreDetail prospectQuality;
        private ScoreDetail yourFit;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class DetailedScores {
        private ScoreDetail opportunityScore;
        private ScoreDetail websiteQuality;
        private ScoreDetail digitalPresence;
        private ScoreDetail buyingIntent;
        private ScoreDetail decisionMakerAccessibility;
        private ScoreDetail growthPotential;
        private ScoreDetail automationReadiness;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ScoreDetail {
        private String level;
        private List<ScoreObservation> observations;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ScoreObservation {
        private String observation;
        private String interpretation;
        private String confidence;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ContactStrategy {
        private String recommendedAction;
        private String expectedDifficulty;
        private String bestChannel;
        private String secondBestChannel;
        private String why;
        private String expectedResponseStyle;
        private String expectedDecisionProcess;
        private List<String> potentialRisks;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class DecisionMaker {
        private SectionConfidence confidence;
        private String mostLikelyDecisionMaker;
        private String reason;
        private String alternativeContact;
        private String preferredCommunicationChannel;
        private String expectedObjections;
        private String bestOutreachTiming;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class OpportunityBreakdown {
        private String title;
        private String priority; // Critical / High / Medium / Low
        private String observation;
        private String interpretation;
        private String businessProfileMatch;
        private String expectedOutcome;
        private String businessImpact;
        private String difficulty; // High / Medium / Low
        private String recommendedService;
        private String estimatedValue; // Very High, High, Medium, Low
        private String possibleFirstDeliverable;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class WebsiteAudit {
        private SectionConfidence confidence;
        private AuditCategory design;
        private AuditCategory mobileExperience;
        private AuditCategory callsToAction;
        private AuditCategory trustSignals;
        private AuditCategory bookingContact;
        private AuditCategory branding;
        private AuditCategory seoBasics;
        private AuditCategory performance;
        private AuditCategory accessibility;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class AuditCategory {
        private String finding;
        private String evidence;
        private String businessImpact;
        private String recommendation;
        private String priority;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class CompetitorSnapshot {
        private String competitorName;
        private String strengths;
        private String weaknesses;
        private String differentiators;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class OutreachKit {
        private String coldEmail;
        private String linkedInMessage;
        private String whatsAppMessage;
        private String phoneCallOpening;
        private String elevatorPitch;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ObjectionHandling {
        private String customerObjection;
        private String recommendedResponse;
        private String whyItWorks;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class FollowUpPlan {
        private FollowUpStep day1;
        private FollowUpStep day3;
        private FollowUpStep day7;
        private FollowUpStep day14;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class FollowUpStep {
        private String action;
        private String goal;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class MeetingPreparation {
        private List<String> questionsToAsk;
        private List<String> topicsToEmphasize;
        private List<String> topicsToAvoid;
        private List<String> likelyPriorities;
        private List<String> upsellOpportunities;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ActionPlan {
        private String week;
        private List<ActionTask> tasks;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ActionTask {
        private String description;
        private String expectedBenefit;
        private String implementationDifficulty;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class NextBestAction {
        private String action;
        private String reason;
        private String expectedValue;
        private String difficulty;
        private String priority;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ProbabilityOfWinning {
        private String rating; // 🟢 Excellent Match, etc.
        private List<String> reasons;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class SearchOpportunityEngine {
        private List<String> primarySearchIntent;
        private List<SearchPrediction> predictedCustomerSearches;
        private List<SearchPrediction> longTailOpportunities;
        private List<ContentOpportunity> contentOpportunities;
        private List<MissedOpportunity> missedOpportunities;
        private List<String> localSeoInsights;
        private List<String> serviceKeywords;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class SearchPrediction {
        private String keyword;
        private String buyerIntent; // Informational / Commercial / Transactional / Navigational
        private String opportunityScore; // High / Medium / Low
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ContentOpportunity {
        private String title;
        private String targetSearch;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class MissedOpportunity {
        private String observation;
        private String recommendation;
    }
}
