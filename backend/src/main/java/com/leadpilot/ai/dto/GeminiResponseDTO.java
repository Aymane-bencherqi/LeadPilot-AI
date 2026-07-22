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
    private MoneyOpportunityScore moneyOpportunityScore;
    
    private DetailedScores detailedScores;
    
    private ContactStrategy contactStrategy;
    private DecisionMaker decisionMaker;
    private List<OpportunityBreakdown> opportunityBreakdown;
    private WebsiteAudit websiteAudit;
    private List<CompetitorXRay> competitorXRay;
    private HyperPersonalizedOutreach outreachKit;
    private List<ObjectionHandling> objectionHandling;
    private FollowUpPlan followUpPlan;
    private MeetingPreparation meetingPreparation;
    private List<ActionPlan> actionPlan;
    
    private List<NextBestAction> nextBestActions;
    private ProbabilityOfWinning probabilityOfWinning;
    private SearchOpportunityEngine searchOpportunityEngine;
    private GrowthIntelligence growthIntelligence;
    private SalesPlaybook salesPlaybook;
    private AiProposalGenerator aiProposalGenerator;
    private ClientWinningBlueprint clientWinningBlueprint;
    
    // NEW: Deal Progression Engine
    private DealProgressionEngine dealProgressionEngine;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class DealProgressionEngine {
        private int currentClosingProbability;
        private Mission nextMission;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Mission {
        private String objective;
        private String whyItMatters;
        private int estimatedTimeMinutes;
        private int rewardProbabilityIncrease;
        
        // NEW Coaching Fields
        private String missionAnalysis; // The brutally honest feedback
        private String followUpStrategy; // What to do if they don't reply
        private String freelancerAdvice; // Advice from experienced freelancers
        private String todaysLesson; // Mistake the user is making or could make
        private String bonusChallenge; // A small actionable homework task
        private String honestOpinion; // Final rating and verdict
        
        private String generatedAssetType; // e.g. "Cold Email", "Trojan Horse Demo"
        private String assetContent; // This will be populated dynamically if needed
    }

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
    public static class MoneyOpportunityScore {
        private String revenuePotential; // Very High, High, Medium, Low
        private String closingDifficulty; // Easy, Medium, Hard
        private String reasoning;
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
        private Reasoning reasoning;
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
        private Reasoning reasoning;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class CompetitorXRay {
        private String competitorName;
        private String digitalStrengths;
        private String weaknesses;
        private String differentiators;
        private SectionConfidence confidence;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class HyperPersonalizedOutreach {
        private String coldEmail;
        private String linkedInMessage;
        private String whatsAppMessage;
        private String phoneCallOpening;
        private String elevatorPitch;
        private String personalizationHook;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class AiProposalGenerator {
        private String conceptTitle;
        private String conceptDescription;
        private String expectedBusinessImpact;
        private String shareablePreview;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Reasoning {
        private String whyThisService;
        private String whyThisProspect;
        private String whyNow;
        private String evidence;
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

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class GrowthIntelligence {
        private List<DiscoveryChannel> customerDiscoveryChannels;
        private List<GrowthOpportunity> growthOpportunities;
        private List<MarketingPriority> marketingPriorities;
        private List<String> serviceAlignment;
        private SalesPositioning salesPositioning;
        private List<QuickWin> quickWins;
        private String strategicSummary;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class DiscoveryChannel {
        private String channel;
        private String importance; // Very High, High, Medium, Low
        private String reason;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class GrowthOpportunity {
        private String channel;
        private String opportunity;
        private String reason;
        private String potentialBenefit;
        private String businessImpact;
        private String difficulty; // High, Medium, Low
        private String priority; // High, Medium, Low
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class MarketingPriority {
        private String title;
        private String priority; // High, Medium, Low
        private String reason;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class SalesPositioning {
        private String positioningAdvice;
        private String reason;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class QuickWin {
        private String action;
        private String description;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class SalesPlaybook {
        private PlaybookStep firstContact;
        private PlaybookStep conversationStarter;
        private PlaybookStep buildInterest;
        private PlaybookStep handleObjections;
        private PlaybookStep closeMeeting;
        private PlaybookStep afterMeeting;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class PlaybookStep {
        private String objective;
        private String whyItMatters;
        private String recommendedAction;
        private List<String> practicalTips;
        private String expectedOutcome;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ClientWinningBlueprint {
        private RealityCheck realityCheck;
        private ReadinessAudit readinessAudit;
        private WhyYouCanWin whyYouCanWin;
        private BestOffer bestOffer;
        private MissionMode missionMode;
        private DecisionTree decisionTree;
        private List<WhatNotToSay> whatNotToSay;
        private List<String> consultantNotes;
        private ProofAndLearning proofAndLearning;
        private List<ToolRecommendation> toolStack;
        private List<CommonMistake> commonMistakes;
        private List<String> expectedBusinessOutcome;
        private String finalConsultantAdvice;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class RealityCheck {
        private String assessment; // e.g. "This prospect is possible but highly competitive."
        private String reasoning;
        private String realisticAlternatives;
        private List<String> practicalRecommendations;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class WhyYouCanWin {
        private List<String> userStrengths;
        private List<String> userWeaknesses;
        private String biggestOpportunity;
        private String biggestRisk;
        private String positioningStrategy;
        private String competitorAdvantage;
        private String compensateMissingExperience;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class WhatNotToSay {
        private String mistake;
        private String whyWeak;
        private String strongerAlternative;
        private String psychology;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ReadinessAudit {
        private String overallScore; // e.g. "Needs Preparation", "Ready"
        private List<ReadinessItem> missingAssets;
        private List<ReadinessItem> preparedAssets;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ReadinessItem {
        private String item;
        private String importance; // "5 Stars", "3 Stars"
        private String estimatedTime;
        private String whyItMatters;
        private String potentialImpact;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class BestOffer {
        private String recommendedOffer;
        private String whyItFits;
        private String painPointSolved;
        private String whyItOutperforms;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class MissionMode {
        private String totalPreparationTime;
        private String estimatedCompletionTime;
        private String difficulty;
        private List<MissionStep> roadmap;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class MissionStep {
        private String executionTimeline;
        private String missionName;
        private String directActionInstruction;
        private String rationale;
        private GeneratedAsset generatedAsset;
        private String confidenceScore;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class GeneratedAsset {
        private String assetType;
        private String assetContent;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class DecisionTree {
        private DecisionBranch ifPositiveReply;
        private DecisionBranch ifAskedForPricing;
        private DecisionBranch ifIgnored;
        private DecisionBranch ifRejected;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class DecisionBranch {
        private String scenario;
        private String recommendedResponse;
        private String generatedResponse;
        private String whyThisWorks;
        private String whatToAvoid;
        private String whatToDoNext;
        private String probability;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ProofAndLearning {
        private String evidence;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ToolRecommendation {
        private String toolName;
        private String category;
        private String whySelected;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class CommonMistake {
        private String mistake;
        private String whyToAvoid;
    }
}
