package com.leadpilot.ai.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.leadpilot.ai.dto.GeminiResponseDTO;
import com.leadpilot.ai.dto.LeadDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Optional;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.boot.web.client.RestTemplateBuilder;
import java.time.Duration;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardOpenOption;

@Service
@Slf4j
public class GeminiService {

    @Value("${openrouter.api-key:YOUR_OPENROUTER_API_KEY_HERE}")
    private String apiKey;

    private final WebsiteContentExtractor websiteContentExtractor;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper().configure(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    private final com.leadpilot.ai.repository.SalesProfileRepository salesProfileRepository;

    public GeminiService(WebsiteContentExtractor websiteContentExtractor, 
                         RestTemplateBuilder restTemplateBuilder,
                         com.leadpilot.ai.repository.SalesProfileRepository salesProfileRepository) {
        this.websiteContentExtractor = websiteContentExtractor;
        this.salesProfileRepository = salesProfileRepository;
        this.restTemplate = restTemplateBuilder
                .setConnectTimeout(Duration.ofSeconds(15))
                .build();
    }

    private static final String AI_URL = "https://openrouter.ai/api/v1/chat/completions";

    public GeminiResponseDTO analyzeAndGenerateEmail(com.leadpilot.ai.entity.User user, LeadDTO lead) {
        log.info("Analyzing lead with Gemini: {}", lead.getCompanyName());

        if ("YOUR_OPENROUTER_API_KEY_HERE".equals(apiKey) || apiKey.isBlank()) {
            log.warn("OpenRouter API Key is not set.");
            throw new RuntimeException("OpenRouter API Key is missing.");
        }

        String websiteContent = websiteContentExtractor.extractText(lead.getWebsite());
        String websiteContext = websiteContent.isEmpty() ? "No website content available." : "Website content: " + websiteContent;

        String serviceName = lead.getUserService() != null && !lead.getUserService().isBlank() 
                ? lead.getUserService() : "AI Solutions and Automation Services";

        String salespersonContext = "";
        java.util.Optional<com.leadpilot.ai.entity.SalesProfile> profileOpt = salesProfileRepository.findByUser(user);
        if (profileOpt.isPresent()) {
            salespersonContext = "\n\n=== SALESPERSON PROFILE ===\n" +
                "The salesperson's specific profile and experience is:\n" +
                profileOpt.get().getProfileData() + "\n" +
                "CRITICAL: You MUST tailor ALL recommendations, outreach kits, and strategies to fit this specific profile and experience level. Do not give generic advice.\n";
        }

        String prompt = String.format(
                "You are a senior enterprise B2B sales consultant. Your goal is to write a highly trustworthy, observation-driven Premium Sales Intelligence Report.\n" +
                "The salesperson using this tool is selling: %s\n" +
                "%s\n" +
                "CORE PRINCIPLES:\n" +
                "- TRUST IS THE PRODUCT: Never pretend certainty. If info cannot be verified, display 'Unknown', 'Unavailable', 'Not detected', 'Could not verify', or 'Potential assumption' instead of inventing facts.\n" +
                "- CONFIDENCE MODEL: Use High / Medium / Low for all confidence scores. Always explain WHY that confidence exists.\n" +
                "- OBSERVATIONS FIRST: Follow the model exactly: Observation -> Interpretation -> Recommendation -> Business Impact. Never guess.\n" +
                "- NEVER INVENT EVIDENCE: Never fabricate traffic, hiring, revenue, tech stack, or ROI numbers. Use qualitative labels.\n" +
                "- NO FAKE SEO METRICS: For the Search Opportunity Engine, NEVER invent search volume, keyword difficulty, or rankings. Use High/Medium/Low Opportunity Scores and classify Buyer Intent.\n" +
                "- GROWTH INTELLIGENCE: The AI Growth Intelligence section MUST heavily adapt to the salesperson's specific profile and NEVER fabricate private analytics. Rely on public observations.\n" +
                "- PERSONALIZE EVERYTHING: Heavily depend on the user's specific business profile. If two users analyze the same business they should receive substantially different reports.\n" +
                "- WEBSITE AUDIT: If no website exists, you MUST output 'Not Available' instead of a score.\n" +
                "- OUTREACH SHOULD FEEL HUMAN: Drop standard AI intros. Reference a real observation, why it matters, connect naturally, and give a CTA.\n" +
                "Analyze this company specifically from the perspective of selling the user's service to them.\n\n" +
                "Company: %s\n" +
                "Industry: %s\n" +
                "Location: %s\n" +
                "Description: %s\n\n" +
                "%s\n\n" +
                "Return your response as valid JSON matching this exact structure:\n" +
                "{\n" +
                "  \"overallConfidence\": { \"level\": \"High\", \"reason\": \"Rich website data found\" },\n" +
                "  \"missingInformation\": \"What specific information was missing? (e.g. No hiring data)\",\n" +
                "  \"potentialRisks\": [\"Risk 1 (e.g. No clear decision maker identified)\", \"Risk 2\"],\n" +
                "  \"evidenceCollected\": [\"✓ Website detected\", \"✓ Instagram profile found\", \"✓ No online store detected\"],\n" +
                "  \"competitiveContext\": [\"Many boutique gyms offer branded apparel.\", \"No evidence this gym currently does.\"],\n" +
                "  \"executiveSummary\": {\n" +
                "    \"bulletPoints\": [\"Why is this company interesting?\", \"Why is it a good fit?\", \"What is the single biggest opportunity?\", \"What should I do first?\"],\n" +
                "    \"worthContacting\": true\n" +
                "  },\n" +
                "  \"whyThisProspect\": {\n" +
                "    \"matchLevel\": \"★★★★★ Strong Match\",\n" +
                "    \"reasons\": [\"Reason 1\", \"Reason 2\"]\n" +
                "  },\n" +
                "  \"moneyOpportunityScore\": {\n" +
                "    \"revenuePotential\": \"High\",\n" +
                "    \"closingDifficulty\": \"Medium\",\n" +
                "    \"reasoning\": \"Strong alignment with your profile and high digital spending capacity.\"\n" +
                "  },\n" +
                "  \"detailedScores\": {\n" +
                "    \"opportunityScore\": { \"level\": \"High\", \"observations\": [{ \"observation\": \"Observation\", \"interpretation\": \"Interpretation\", \"confidence\": \"Medium\" }] },\n" +
                "    \"websiteQuality\": { \"level\": \"Low\", \"observations\": [{ \"observation\": \"Observation\", \"interpretation\": \"Interpretation\", \"confidence\": \"Medium\" }] },\n" +
                "    \"digitalPresence\": { \"level\": \"Medium\", \"observations\": [{ \"observation\": \"Observation\", \"interpretation\": \"Interpretation\", \"confidence\": \"Medium\" }] },\n" +
                "    \"buyingIntent\": { \"level\": \"Low\", \"observations\": [{ \"observation\": \"Observation\", \"interpretation\": \"Interpretation\", \"confidence\": \"Medium\" }] },\n" +
                "    \"decisionMakerAccessibility\": { \"level\": \"High\", \"observations\": [{ \"observation\": \"Observation\", \"interpretation\": \"Interpretation\", \"confidence\": \"Medium\" }] },\n" +
                "    \"growthPotential\": { \"level\": \"Medium\", \"observations\": [{ \"observation\": \"Observation\", \"interpretation\": \"Interpretation\", \"confidence\": \"Medium\" }] },\n" +
                "    \"automationReadiness\": { \"level\": \"Low\", \"observations\": [{ \"observation\": \"Observation\", \"interpretation\": \"Interpretation\", \"confidence\": \"Medium\" }] }\n" +
                "  },\n" +
                "  \"contactStrategy\": {\n" +
                "    \"recommendedAction\": \"🟢 Contact Immediately\",\n" +
                "    \"expectedDifficulty\": \"Low\",\n" +
                "    \"bestChannel\": \"WhatsApp\",\n" +
                "    \"secondBestChannel\": \"LinkedIn\",\n" +
                "    \"why\": \"Business actively communicates through direct messaging.\",\n" +
                "    \"expectedResponseStyle\": \"Direct and fast\",\n" +
                "    \"expectedDecisionProcess\": \"Quick, owner-led\",\n" +
                "    \"potentialRisks\": [\"Decision-maker may prefer local in-person pitches\"]\n" +
                "  },\n" +
                "  \"decisionMaker\": {\n" +
                "    \"confidence\": { \"level\": \"Medium\", \"reason\": \"Inferred from company size\" },\n" +
                "    \"mostLikelyDecisionMaker\": \"Role or Title (or 'Unable to identify')\",\n" +
                "    \"reason\": \"Why them?\",\n" +
                "    \"alternativeContact\": \"Alternative Role\",\n" +
                "    \"preferredCommunicationChannel\": \"Channel\",\n" +
                "    \"expectedObjections\": \"Objections\",\n" +
                "    \"bestOutreachTiming\": \"When to reach out\"\n" +
                "  },\n" +
                "  \"opportunityBreakdown\": [\n" +
                "    {\n" +
                "      \"title\": \"Highly specific opportunity (e.g. Automate appointment reminders)\",\n" +
                "      \"priority\": \"High\",\n" +
                "      \"observation\": \"Specific observation from website\",\n" +
                "      \"interpretation\": \"What this probably means\",\n" +
                "      \"businessProfileMatch\": \"How it matches the user's specific skills/portfolio\",\n" +
                "      \"expectedOutcome\": \"Qualitative outcome (e.g. faster response times)\",\n" +
                "      \"businessImpact\": \"Business impact\",\n" +
                "      \"reasoning\": { \"whyThisService\": \"Why this?\", \"whyThisProspect\": \"Why them?\", \"whyNow\": \"Why now?\", \"evidence\": \"Evidence\" },\n" +
                "      \"difficulty\": \"Low\",\n" +
                "      \"recommendedService\": \"Specific service the user offers\",\n" +
                "      \"estimatedValue\": \"High\",\n" +
                "      \"possibleFirstDeliverable\": \"Mockup / Audit / Wireframe\"\n" +
                "    }\n" +
                "  ],\n" +
                "  \"websiteAudit\": {\n" +
                "    \"confidence\": { \"level\": \"High\", \"reason\": \"Website successfully analyzed (Use 'Not Available' for level if missing)\" },\n" +
                "    \"design\": { \"finding\": \"Finding\", \"evidence\": \"Evidence\", \"businessImpact\": \"Impact\", \"recommendation\": \"Recommendation\", \"priority\": \"High\", \"reasoning\": { \"whyThisService\": \"Why\", \"whyThisProspect\": \"Why\", \"whyNow\": \"Why\", \"evidence\": \"Evidence\" } }\n" +
                "  },\n" +
                "  \"competitorXRay\": [\n" +
                "    { \"competitorName\": \"Name\", \"digitalStrengths\": \"Strengths\", \"weaknesses\": \"Weaknesses\", \"differentiators\": \"Diffs\", \"confidence\": { \"level\": \"High\", \"reason\": \"Verified\" } }\n" +
                "  ],\n" +
                "  \"outreachKit\": {\n" +
                "    \"coldEmail\": \"Hyper-personalized email. Greeting -> Specific observation -> Why it matters -> Natural pitch -> Simple CTA.\",\n" +
                "    \"linkedInMessage\": \"Hyper-personalized LinkedIn DM...\",\n" +
                "    \"whatsAppMessage\": \"Hyper-personalized WhatsApp...\",\n" +
                "    \"phoneCallOpening\": \"Personalized script opening...\",\n" +
                "    \"elevatorPitch\": \"30 second personalized pitch...\",\n" +
                "    \"personalizationHook\": \"The exact verifiable observation used to hook them\"\n" +
                "  },\n" +
                "  \"nextBestActions\": [\n" +
                "    { \"action\": \"Action\", \"reason\": \"Reason\", \"expectedValue\": \"High\", \"difficulty\": \"Low\", \"priority\": \"High\" }\n" +
                "  ],\n" +
                "  \"probabilityOfWinning\": {\n" +
                "    \"rating\": \"🟢 Strong Match\",\n" +
                "    \"reasons\": [\"Fits preferred industry\", \"Website shows opportunities aligned with your services\"]\n" +
                "  },\n" +
                "  \"searchOpportunityEngine\": {\n" +
                "    \"primarySearchIntent\": [\"Looking for a service\", \"Local search\"],\n" +
                "    \"predictedCustomerSearches\": [\n" +
                "      { \"keyword\": \"boutique gym Rabat\", \"buyerIntent\": \"Commercial\", \"opportunityScore\": \"High\" }\n" +
                "    ],\n" +
                "    \"longTailOpportunities\": [\n" +
                "      { \"keyword\": \"women's functional training Rabat\", \"buyerIntent\": \"Informational\", \"opportunityScore\": \"Medium\" }\n" +
                "    ],\n" +
                "    \"contentOpportunities\": [\n" +
                "      { \"title\": \"The Complete Guide to Functional Training in Rabat\", \"targetSearch\": \"functional training Rabat\" }\n" +
                "    ],\n" +
                "    \"missedOpportunities\": [\n" +
                "      { \"observation\": \"Customers may search for personal coaching\", \"recommendation\": \"Create a dedicated service page.\" }\n" +
                "    ],\n" +
                "    \"localSeoInsights\": [\"Create neighborhood pages for Agdal and Hay Riad.\"],\n" +
                "    \"serviceKeywords\": [\"AI automation agency Morocco\", \"WhatsApp automation\"]\n" +
                "  },\n" +
                "  \"growthIntelligence\": {\n" +
                "    \"customerDiscoveryChannels\": [\n" +
                "      { \"channel\": \"Google Maps\", \"importance\": \"Very High\", \"reason\": \"Customers frequently search for nearby businesses.\" }\n" +
                "    ],\n" +
                "    \"growthOpportunities\": [\n" +
                "      { \"channel\": \"Instagram\", \"opportunity\": \"Create member-generated content\", \"reason\": \"Community businesses grow through social proof.\", \"potentialBenefit\": \"Higher engagement\", \"businessImpact\": \"More qualified leads\", \"difficulty\": \"Low\", \"priority\": \"High\" }\n" +
                "    ],\n" +
                "    \"marketingPriorities\": [\n" +
                "      { \"title\": \"Google Maps Optimization\", \"priority\": \"High\", \"reason\": \"Largest likely acquisition channel.\" }\n" +
                "    ],\n" +
                "    \"serviceAlignment\": [\"Custom Apparel\", \"Brand Merchandise\", \"Instagram Launch Campaign\"],\n" +
                "    \"salesPositioning\": {\n" +
                "      \"positioningAdvice\": \"Lead with community merchandise rather than website redesign.\",\n" +
                "      \"reason\": \"High visual appeal is the most direct path to value for them.\"\n" +
                "    },\n" +
                "    \"quickWins\": [\n" +
                "      { \"action\": \"Create a t-shirt mockup\", \"description\": \"Send a visual mockup via DM\" }\n" +
                "    ],\n" +
                "    \"strategicSummary\": \"This business appears to rely primarily on Google Maps... Your strongest positioning is...\"\n" +
                "  },\n" +
                "  \"salesPlaybook\": {\n" +
                "    \"firstContact\": { \"objective\": \"Objective\", \"whyItMatters\": \"Why\", \"recommendedAction\": \"Action\", \"practicalTips\": [\"Tip 1\"], \"expectedOutcome\": \"Outcome\" },\n" +
                "    \"conversationStarter\": { \"objective\": \"Objective\", \"whyItMatters\": \"Why\", \"recommendedAction\": \"Action\", \"practicalTips\": [\"Tip 1\"], \"expectedOutcome\": \"Outcome\" },\n" +
                "    \"buildInterest\": { \"objective\": \"Objective\", \"whyItMatters\": \"Why\", \"recommendedAction\": \"Action\", \"practicalTips\": [\"Tip 1\"], \"expectedOutcome\": \"Outcome\" },\n" +
                "    \"handleObjections\": { \"objective\": \"Objective\", \"whyItMatters\": \"Why\", \"recommendedAction\": \"Action\", \"practicalTips\": [\"Tip 1\"], \"expectedOutcome\": \"Outcome\" },\n" +
                "    \"closeMeeting\": { \"objective\": \"Objective\", \"whyItMatters\": \"Why\", \"recommendedAction\": \"Action\", \"practicalTips\": [\"Tip 1\"], \"expectedOutcome\": \"Outcome\" },\n" +
                "    \"afterMeeting\": { \"objective\": \"Objective\", \"whyItMatters\": \"Why\", \"recommendedAction\": \"Action\", \"practicalTips\": [\"Tip 1\"], \"expectedOutcome\": \"Outcome\" }\n" +
                "  },\n" +
                "  \"aiProposalGenerator\": {\n" +
                "    \"conceptTitle\": \"Chatbot Demo\",\n" +
                "    \"conceptDescription\": \"Describe the concept\",\n" +
                "    \"expectedBusinessImpact\": \"Expected business impact\",\n" +
                "    \"shareablePreview\": \"The actual text/script the freelancer can send to the client saying 'I built this for you'\"\n" +
                "  },\n" +
                "  \"clientWinningBlueprint\": {\n" +
                "    \"realityCheck\": { \"assessment\": \"This prospect is possible but highly competitive.\", \"reasoning\": \"Why it is realistic or not.\", \"realisticAlternatives\": \"Smaller local agencies\" },\n" +
                "    \"readinessAudit\": {\n" +
                "      \"overallScore\": \"Needs Preparation\",\n" +
                "      \"missingAssets\": [{ \"item\": \"Chatbot Demo\", \"importance\": \"5 Stars\", \"estimatedTime\": \"45 minutes\", \"whyItMatters\": \"To show proof of work.\", \"potentialImpact\": \"High\" }],\n" +
                "      \"preparedAssets\": [{ \"item\": \"LinkedIn Profile\", \"importance\": \"3 Stars\", \"estimatedTime\": \"0 minutes\", \"whyItMatters\": \"Basic trust.\", \"potentialImpact\": \"Low\" }]\n" +
                "    },\n" +
                "    \"bestOffer\": { \"recommendedOffer\": \"Offer\", \"whyItFits\": \"Why it fits\", \"painPointSolved\": \"Pain point\", \"whyItOutperforms\": \"Why it's better\" },\n" +
                "    \"missionMode\": {\n" +
                "      \"estimatedCompletionTime\": \"3 Days\",\n" +
                "      \"difficulty\": \"Medium\",\n" +
                "      \"roadmap\": [{ \"action\": \"Do this\", \"psychologyPrinciple\": \"Reciprocity\", \"whyThisTiming\": \"They are active online.\" }]\n" +
                "    },\n" +
                "    \"decisionTree\": {\n" +
                "      \"ifPositiveReply\": { \"scenario\": \"If they say yes\", \"recommendedResponse\": \"Great, here is my calendar.\", \"whyThisWorks\": \"Reduces friction.\" },\n" +
                "      \"ifAskedForPricing\": { \"scenario\": \"If they ask price\", \"recommendedResponse\": \"Let's do a free audit first.\", \"whyThisWorks\": \"Builds value before cost.\" },\n" +
                "      \"ifIgnored\": { \"scenario\": \"If they ignore you\", \"recommendedResponse\": \"Wait 3 days, send value.\", \"whyThisWorks\": \"Persistence without annoyance.\" },\n" +
                "      \"ifRejected\": { \"scenario\": \"If they say no\", \"recommendedResponse\": \"Thanks, can I share free resources?\", \"whyThisWorks\": \"Leaves door open.\" }\n" +
                "    },\n" +
                "    \"consultantNotes\": [\"If I were selling this, I would never mention AI first.\"],\n" +
                "    \"proofAndLearning\": { \"evidence\": \"Industry report or 'No strong public evidence is currently available.'\" },\n" +
                "    \"toolStack\": [{ \"toolName\": \"Name\", \"category\": \"Category\", \"whySelected\": \"Why\" }],\n" +
                "    \"commonMistakes\": [{ \"mistake\": \"Mistake\", \"whyToAvoid\": \"Why to avoid\" }],\n" +
                "    \"expectedBusinessOutcome\": [\"Higher response rates\", \"Reduced manual work\"],\n" +
                "    \"finalConsultantAdvice\": \"If I were in your position, this is exactly how I'd try to win this client: ...\"\n" +
                "  }\n" +
                "}\n\n" +
                "Rules:\n" +
                "1. 'contactStrategy.recommendedAction' must be '🟢 Contact Immediately', '🟡 Contact Later', or '🔴 Skip'.\n" +
                "2. 'probabilityOfWinning.rating' must be '🟢 Excellent Match', '🟢 Strong Match', '🟡 Worth Contacting', '🟠 Low Priority', or '🔴 Not Recommended'.\n" +
                "3. The 'salesPlaybook' must directly reflect the salesperson's profile. An AI agency and a design agency should get totally different conversation starters and objection handling strategies.\n" +
                "4. For the 'clientWinningBlueprint', you MUST act as a senior business consultant whose ONLY objective is helping the user win this client. Be brutally honest. If the target is unrealistic for a beginner, say so.\n",
                serviceName, salespersonContext, lead.getCompanyName(), lead.getIndustry(), lead.getCity(), lead.getShortDescription(), websiteContext
        );

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.set("Content-Type", "application/json");
            headers.set("Authorization", "Bearer " + apiKey.trim());

            Map<String, Object> message = new HashMap<>();
            message.put("role", "user");
            message.put("content", prompt);

            Map<String, Object> body = new HashMap<>();
            body.put("messages", List.of(message));
            body.put("model", "openai/gpt-4o-mini");
            body.put("temperature", 0.1);
            body.put("response_format", Map.of("type", "json_object"));

            HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(body, headers);

            ResponseEntity<String> response = restTemplate.exchange(
                    AI_URL,
                    HttpMethod.POST,
                    requestEntity,
                    String.class
            );

            JsonNode rootNode = objectMapper.readTree(response.getBody());
            String responseText = rootNode.path("choices").get(0)
                    .path("message").path("content").asText();

            responseText = responseText.trim();
            if (responseText.startsWith("```json")) {
                responseText = responseText.substring(7);
            } else if (responseText.startsWith("```")) {
                responseText = responseText.substring(3);
            }
            responseText = responseText.trim();
            if (responseText.endsWith("```")) {
                responseText = responseText.substring(0, responseText.length() - 3);
            }
            responseText = responseText.trim();

            GeminiResponseDTO dto = objectMapper.readValue(responseText, GeminiResponseDTO.class);

            return dto;
        } catch (org.springframework.web.client.HttpStatusCodeException e) {
            log.error("AI API Error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            try { java.nio.file.Files.writeString(java.nio.file.Path.of("error.txt"), "API Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString()); } catch (Exception ex) {}
            return getFallbackMockData(lead);
        } catch (Exception e) {
            log.error("Failed to fetch analysis from AI", e);
            try { java.nio.file.Files.writeString(java.nio.file.Path.of("error.txt"), "General Error: " + e.getMessage() + "\n" + Arrays.toString(e.getStackTrace())); } catch (Exception ex) {}
            return getFallbackMockData(lead);
        }
    }

    private GeminiResponseDTO getFallbackMockData(LeadDTO lead) {
        GeminiResponseDTO dto = new GeminiResponseDTO();
        
        dto.setOverallConfidence(new GeminiResponseDTO.SectionConfidence("Low", "API limit reached. Showing generic placeholder data."));
        dto.setMissingInformation("Full AI analysis is temporarily unavailable due to high API demand.");
        dto.setPotentialRisks(List.of("Unable to assess specific risks at this time."));
        dto.setEvidenceCollected(List.of("✓ Detected industry: " + lead.getIndustry(), "✓ Target location: " + lead.getCity()));
        dto.setCompetitiveContext(List.of("Awaiting full competitive market analysis."));
        
        GeminiResponseDTO.ExecutiveSummary exec = new GeminiResponseDTO.ExecutiveSummary();
        exec.setBulletPoints(List.of(
            "Company appears to be active in the " + lead.getIndustry() + " sector.",
            "Located in " + lead.getCity() + ".",
            "Further AI analysis is currently unavailable."
        ));
        exec.setWorthContacting(true);
        dto.setExecutiveSummary(exec);
        
        GeminiResponseDTO.WhyThisProspect why = new GeminiResponseDTO.WhyThisProspect();
        why.setMatchLevel("★★★☆☆ Unknown Match");
        why.setReasons(List.of("Operates in a relevant industry", "Business is currently active"));
        dto.setWhyThisProspect(why);

        GeminiResponseDTO.MoneyOpportunityScore oppScore = new GeminiResponseDTO.MoneyOpportunityScore();
        oppScore.setRevenuePotential("Medium");
        oppScore.setClosingDifficulty("Medium");
        oppScore.setReasoning("Awaiting full AI analysis to determine true revenue potential.");
        dto.setMoneyOpportunityScore(oppScore);
        
        GeminiResponseDTO.DetailedScores scores = new GeminiResponseDTO.DetailedScores();
        scores.setOpportunityScore(new GeminiResponseDTO.ScoreDetail("Medium", List.of()));
        scores.setWebsiteQuality(new GeminiResponseDTO.ScoreDetail("Not Available", List.of()));
        scores.setDigitalPresence(new GeminiResponseDTO.ScoreDetail("Medium", List.of()));
        scores.setBuyingIntent(new GeminiResponseDTO.ScoreDetail("Medium", List.of()));
        scores.setDecisionMakerAccessibility(new GeminiResponseDTO.ScoreDetail("Medium", List.of()));
        scores.setGrowthPotential(new GeminiResponseDTO.ScoreDetail("Medium", List.of()));
        scores.setAutomationReadiness(new GeminiResponseDTO.ScoreDetail("Medium", List.of()));
        dto.setDetailedScores(scores);

        GeminiResponseDTO.ContactStrategy strategy = new GeminiResponseDTO.ContactStrategy();
        strategy.setRecommendedAction("🟡 Contact Later");
        strategy.setExpectedDifficulty("Unknown");
        strategy.setBestChannel("Email");
        strategy.setSecondBestChannel("LinkedIn");
        strategy.setWhy("Waiting for full AI analysis to generate a tailored strategy.");
        strategy.setExpectedResponseStyle("Unknown");
        strategy.setExpectedDecisionProcess("Unknown");
        strategy.setPotentialRisks(List.of("Awaiting full risk assessment"));
        dto.setContactStrategy(strategy);
        
        GeminiResponseDTO.DecisionMaker dm = new GeminiResponseDTO.DecisionMaker();
        dm.setConfidence(new GeminiResponseDTO.SectionConfidence("Low", "Awaiting AI"));
        dm.setMostLikelyDecisionMaker("Owner / Manager");
        dm.setReason("General contact for most businesses.");
        dm.setAlternativeContact("N/A");
        dm.setPreferredCommunicationChannel("Email or LinkedIn");
        dm.setExpectedObjections("Unknown");
        dm.setBestOutreachTiming("During business hours");
        dto.setDecisionMaker(dm);

        GeminiResponseDTO.WebsiteAudit audit = new GeminiResponseDTO.WebsiteAudit();
        audit.setConfidence(new GeminiResponseDTO.SectionConfidence("Not Available", "Audit unavailable during API limits"));
        dto.setWebsiteAudit(audit);

        String serviceName = lead.getUserService() != null && !lead.getUserService().isBlank() 
                ? lead.getUserService() : "our services";

        GeminiResponseDTO.OpportunityBreakdown opp = new GeminiResponseDTO.OpportunityBreakdown();
        opp.setTitle("Explore Potential Synergies");
        opp.setPriority("Medium");
        opp.setObservation("Company is active in " + lead.getIndustry() + ".");
        opp.setInterpretation("There may be an opportunity to assist them with " + serviceName + ".");
        opp.setBusinessProfileMatch("Relevant to your general offerings.");
        opp.setExpectedOutcome("Open a dialogue to uncover specific needs.");
        opp.setBusinessImpact("Potential new client acquisition.");
        opp.setDifficulty("Medium");
        opp.setRecommendedService(serviceName);
        opp.setEstimatedValue("Medium");
        opp.setPossibleFirstDeliverable("Initial Consultation");
        dto.setOpportunityBreakdown(List.of(opp));

        dto.setCompetitorXRay(new java.util.ArrayList<>());

        GeminiResponseDTO.SearchOpportunityEngine seoEngine = new GeminiResponseDTO.SearchOpportunityEngine();
        seoEngine.setPrimarySearchIntent(List.of("Information gathering", "Local service providers"));
        seoEngine.setPredictedCustomerSearches(List.of(
            new GeminiResponseDTO.SearchPrediction(lead.getIndustry() + " in " + lead.getCity(), "Commercial", "High"),
            new GeminiResponseDTO.SearchPrediction("best " + lead.getIndustry() + " near me", "Commercial", "High")
        ));
        seoEngine.setLongTailOpportunities(List.of(
            new GeminiResponseDTO.SearchPrediction("how to choose a " + lead.getIndustry(), "Informational", "Medium")
        ));
        seoEngine.setContentOpportunities(List.of(
            new GeminiResponseDTO.ContentOpportunity("Ultimate Guide to " + lead.getIndustry() + " in " + lead.getCity(), lead.getIndustry() + " " + lead.getCity())
        ));
        seoEngine.setMissedOpportunities(List.of(
            new GeminiResponseDTO.MissedOpportunity("Customers likely search for specific services", "Ensure all core services have dedicated landing pages.")
        ));
        seoEngine.setLocalSeoInsights(List.of("Optimize Google Business Profile for " + lead.getCity()));
        seoEngine.setServiceKeywords(List.of(serviceName, lead.getIndustry()));
        dto.setSearchOpportunityEngine(seoEngine);

        GeminiResponseDTO.GrowthIntelligence growth = new GeminiResponseDTO.GrowthIntelligence();
        growth.setCustomerDiscoveryChannels(List.of(
            new GeminiResponseDTO.DiscoveryChannel("Google Maps", "High", "Local businesses rely heavily on local search."),
            new GeminiResponseDTO.DiscoveryChannel("Word of Mouth", "Medium", "Common for this industry.")
        ));
        growth.setGrowthOpportunities(List.of(
            new GeminiResponseDTO.GrowthOpportunity("Google Maps", "Increase review count", "Improves visibility", "Higher local ranking", "More qualified leads", "Low", "High")
        ));
        growth.setMarketingPriorities(List.of(
            new GeminiResponseDTO.MarketingPriority("Local Search Optimization", "High", "Most direct acquisition channel.")
        ));
        growth.setServiceAlignment(List.of(
            "Service offering 1", "Service offering 2"
        ));
        growth.setSalesPositioning(new GeminiResponseDTO.SalesPositioning("Lead with value rather than features.", "Establishes trust immediately."));
        growth.setQuickWins(List.of(
            new GeminiResponseDTO.QuickWin("Provide free audit", "Share 2-3 quick improvements they can make today.")
        ));
        growth.setStrategicSummary("Based on available data, the focus should be on local visibility and direct outreach.");
        dto.setGrowthIntelligence(growth);

        GeminiResponseDTO.HyperPersonalizedOutreach kit = new GeminiResponseDTO.HyperPersonalizedOutreach();
        kit.setColdEmail("Subject: Question about your upcoming projects at " + lead.getCompanyName() + "\n\nHi there,\n\nI was looking into businesses in the " + lead.getIndustry() + " space and " + lead.getCompanyName() + " stood out.\n\nI help businesses with " + serviceName + " and I'd love to learn more about your current needs to see if there's a fit.\n\nOpen to a quick chat next week?\n\nBest,\nSales");
        kit.setLinkedInMessage("Hi! I help companies in your space with " + serviceName + ". I'd love to connect and see if there's any way we could work together.");
        kit.setWhatsAppMessage("Hi, I noticed " + lead.getCompanyName() + " is active in " + lead.getCity() + ". I specialize in " + serviceName + " and would love to chat briefly when you have time.");
        kit.setPhoneCallOpening("Hi, this is [Name]. I work with businesses in your industry providing " + serviceName + ". I was wondering if you had 2 minutes to discuss your current setup?");
        kit.setElevatorPitch("We help businesses like yours achieve their goals by providing tailored " + serviceName + " solutions.");
        dto.setOutreachKit(kit);
        
        GeminiResponseDTO.NextBestAction action1 = new GeminiResponseDTO.NextBestAction("Send LinkedIn request", "CEO appears active", "Medium", "Low", "High");
        GeminiResponseDTO.NextBestAction action2 = new GeminiResponseDTO.NextBestAction("Follow up with email", "Standard protocol", "Low", "Low", "Medium");
        dto.setNextBestActions(List.of(action1, action2));
        
        GeminiResponseDTO.ProbabilityOfWinning prob = new GeminiResponseDTO.ProbabilityOfWinning();
        prob.setRating("🟡 Worth Contacting");
        prob.setReasons(List.of("Matches industry", "Within general target audience", "Fallback analysis cannot confirm deep intent"));
        dto.setProbabilityOfWinning(prob);

        GeminiResponseDTO.ClientWinningBlueprint blueprint = new GeminiResponseDTO.ClientWinningBlueprint();
        blueprint.setRealityCheck(new GeminiResponseDTO.RealityCheck("This prospect is an excellent target.", "Good size and fit.", "None needed."));
        
        GeminiResponseDTO.ReadinessAudit readinessAudit = new GeminiResponseDTO.ReadinessAudit();
        readinessAudit.setOverallScore("Needs Preparation");
        readinessAudit.setMissingAssets(List.of(new GeminiResponseDTO.ReadinessItem("Portfolio", "5 Stars", "2 hours", "To show past work.", "High")));
        readinessAudit.setPreparedAssets(List.of(new GeminiResponseDTO.ReadinessItem("LinkedIn Profile", "3 Stars", "0 mins", "Basic trust.", "Low")));
        blueprint.setReadinessAudit(readinessAudit);
        
        blueprint.setBestOffer(new GeminiResponseDTO.BestOffer("Full integration", "Fits their scale.", "Saves time.", "Better ROI."));
        
        GeminiResponseDTO.MissionMode mission = new GeminiResponseDTO.MissionMode();
        mission.setEstimatedCompletionTime("3 Days");
        mission.setDifficulty("Medium");
        mission.setRoadmap(List.of(new GeminiResponseDTO.MissionStep("Research company", "Reciprocity", "Do this first.")));
        blueprint.setMissionMode(mission);
        
        GeminiResponseDTO.DecisionTree tree = new GeminiResponseDTO.DecisionTree();
        tree.setIfPositiveReply(new GeminiResponseDTO.DecisionBranch("If positive", "Send calendar", "Reduces friction"));
        tree.setIfAskedForPricing(new GeminiResponseDTO.DecisionBranch("If pricing", "Free audit", "Builds value"));
        tree.setIfIgnored(new GeminiResponseDTO.DecisionBranch("If ignored", "Wait", "Avoids annoyance"));
        tree.setIfRejected(new GeminiResponseDTO.DecisionBranch("If rejected", "Provide resources", "Leaves door open"));
        blueprint.setDecisionTree(tree);

        blueprint.setConsultantNotes(List.of("Don't talk about tech."));
        blueprint.setProofAndLearning(new GeminiResponseDTO.ProofAndLearning("No strong public evidence is currently available."));
        blueprint.setToolStack(List.of(new GeminiResponseDTO.ToolRecommendation("Make", "Automation", "Easy to learn.")));
        blueprint.setCommonMistakes(List.of(new GeminiResponseDTO.CommonMistake("Talking too much", "Listen instead.")));
        blueprint.setExpectedBusinessOutcome(List.of("More booked meetings."));
        blueprint.setFinalConsultantAdvice("If I were in your position, this is exactly how I'd try to win this client: just ask them about their biggest bottleneck.");
        dto.setClientWinningBlueprint(blueprint);
        
        return dto;
    }
}
