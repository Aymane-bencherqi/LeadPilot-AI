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

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class GeminiService {

    @Value("${gemini.api-key:YOUR_GEMINI_API_KEY_HERE}")
    private String apiKey;

    private final WebsiteContentExtractor websiteContentExtractor;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper().configure(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    private final com.leadpilot.ai.repository.SalesProfileRepository salesProfileRepository;

    private static final String GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key={apiKey}";

    public GeminiResponseDTO analyzeAndGenerateEmail(com.leadpilot.ai.entity.User user, LeadDTO lead) {
        log.info("Analyzing lead with Gemini: {}", lead.getCompanyName());

        if ("YOUR_GEMINI_API_KEY_HERE".equals(apiKey) || apiKey.isBlank()) {
            log.warn("Gemini API Key is not set.");
            throw new RuntimeException("Gemini API Key is missing.");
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
                "  \"prospectFitScore\": {\n" +
                "    \"confidence\": { \"level\": \"Medium\", \"reason\": \"Clear alignment with user profile\" },\n" +
                "    \"prospectQuality\": { \"level\": \"High\", \"observations\": [{ \"observation\": \"Active business\", \"interpretation\": \"Stable target\", \"confidence\": \"High\" }] },\n" +
                "    \"yourFit\": { \"level\": \"High\", \"observations\": [{ \"observation\": \"Matches target industry\", \"interpretation\": \"Service compatibility is high\", \"confidence\": \"High\" }] }\n" +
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
                "      \"difficulty\": \"Low\",\n" +
                "      \"recommendedService\": \"Specific service the user offers\",\n" +
                "      \"estimatedValue\": \"High\",\n" +
                "      \"possibleFirstDeliverable\": \"Mockup / Audit / Wireframe\"\n" +
                "    }\n" +
                "  ],\n" +
                "  \"websiteAudit\": {\n" +
                "    \"confidence\": { \"level\": \"High\", \"reason\": \"Website successfully analyzed (Use 'Not Available' for level if missing)\" },\n" +
                "    \"design\": { \"finding\": \"Finding\", \"evidence\": \"Evidence\", \"businessImpact\": \"Impact\", \"recommendation\": \"Recommendation\", \"priority\": \"High\" }\n" +
                "  },\n" +
                "  \"competitorSnapshot\": [],\n" +
                "  \"outreachKit\": {\n" +
                "    \"coldEmail\": \"Human-sounding email. Greeting -> Specific observation -> Why it matters -> Natural pitch -> Simple CTA.\",\n" +
                "    \"linkedInMessage\": \"Short personalized LinkedIn DM...\",\n" +
                "    \"whatsAppMessage\": \"Short personalized WhatsApp...\",\n" +
                "    \"phoneCallOpening\": \"Personalized script opening...\",\n" +
                "    \"elevatorPitch\": \"30 second personalized pitch...\"\n" +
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
                "  }\n" +
                "}\n\n" +
                "Rules:\n" +
                "1. 'contactStrategy.recommendedAction' must be '🟢 Contact Immediately', '🟡 Contact Later', or '🔴 Skip'.\n" +
                "2. 'probabilityOfWinning.rating' must be '🟢 Excellent Match', '🟢 Strong Match', '🟡 Worth Contacting', '🟠 Low Priority', or '🔴 Not Recommended'.\n",
                serviceName, salespersonContext, lead.getCompanyName(), lead.getIndustry(), lead.getCity(), lead.getShortDescription(), websiteContext
        );

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.set("Content-Type", "application/json");

            Map<String, Object> part = new HashMap<>();
            part.put("text", prompt);

            Map<String, Object> content = new HashMap<>();
            content.put("parts", List.of(part));

            Map<String, Object> generationConfig = new HashMap<>();
            generationConfig.put("responseMimeType", "application/json");

            Map<String, Object> body = new HashMap<>();
            body.put("contents", List.of(content));
            body.put("generationConfig", generationConfig);

            HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(body, headers);

            ResponseEntity<String> response = restTemplate.exchange(
                    GEMINI_URL,
                    HttpMethod.POST,
                    requestEntity,
                    String.class,
                    apiKey
            );

            JsonNode rootNode = objectMapper.readTree(response.getBody());
            String responseText = rootNode.path("candidates").get(0)
                    .path("content").path("parts").get(0).path("text").asText();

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
            log.error("Gemini API Error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            return getFallbackMockData(lead);
        } catch (Exception e) {
            log.error("Failed to fetch analysis from Gemini", e);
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

        GeminiResponseDTO.ProspectFitScore fit = new GeminiResponseDTO.ProspectFitScore();
        fit.setConfidence(new GeminiResponseDTO.SectionConfidence("Low", "Pending real AI analysis"));
        fit.setProspectQuality(new GeminiResponseDTO.ScoreDetail("Medium", List.of(new GeminiResponseDTO.ScoreObservation("Active business", "Target is active", "Medium"))));
        fit.setYourFit(new GeminiResponseDTO.ScoreDetail("Medium", List.of(new GeminiResponseDTO.ScoreObservation("Insufficient data", "Cannot determine precise fit", "Low"))));
        dto.setProspectFitScore(fit);
        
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

        dto.setCompetitorSnapshot(new java.util.ArrayList<>());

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

        GeminiResponseDTO.OutreachKit kit = new GeminiResponseDTO.OutreachKit();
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

        return dto;
    }
}
