package com.leadpilot.ai;

import org.springframework.http.*;
import org.springframework.web.client.RestTemplate;
import java.util.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;
import com.leadpilot.ai.dto.GeminiResponseDTO;
import com.fasterxml.jackson.databind.DeserializationFeature;

public class TestGptParser {
    public static void main(String[] args) {
        String apiKey = "YOUR_OPENROUTER_API_KEY_HERE";
        String AI_URL = "https://openrouter.ai/api/v1/chat/completions";
        
        RestTemplate restTemplate = new RestTemplate();
        ObjectMapper objectMapper = new ObjectMapper().configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        
        HttpHeaders headers = new HttpHeaders();
        headers.set("Content-Type", "application/json");
        headers.set("Authorization", "Bearer " + apiKey);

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
                "  },\n" +
                "  \"growthIntelligence\": {\n" +
                "    \"customerDiscoveryChannels\": [\n" +
                "      { \"channel\": \"Google Maps\", \"importance\": \"Very High\", \"reason\": \"Customers frequently search for nearby businesses.\" }\n" +
                "    ],\n" +
                "    \"growthOpportunities\": [\n" +
                "      { \"channel\": \"Instagram\", \"opportunity\": \"Create member-generated content\", \"reason\": \"Community businesses grow through social proof.\", \"potentialBenefit\": \"Higher engagement\", \"difficulty\": \"Low\", \"priority\": \"High\" }\n" +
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
                "  }\n" +
                "}\n\n" +
                "Rules:\n" +
                "1. 'contactStrategy.recommendedAction' must be '🟢 Contact Immediately', '🟡 Contact Later', or '🔴 Skip'.\n" +
                "2. 'probabilityOfWinning.rating' must be '🟢 Excellent Match', '🟢 Strong Match', '🟡 Worth Contacting', '🟠 Low Priority', or '🔴 Not Recommended'.\n",
                "AI Solutions", "Salesperson profile", "Example Company", "Technology", "New York", "A tech company", "No website content available."
        );

        Map<String, Object> message = new HashMap<>();
        message.put("role", "user");
        message.put("content", prompt);

        Map<String, Object> body = new HashMap<>();
        body.put("messages", List.of(message));
        body.put("model", "openai/gpt-4o-mini");
        body.put("temperature", 0.1);
        body.put("response_format", Map.of("type", "json_object"));

        HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.exchange(
                    AI_URL,
                    HttpMethod.POST,
                    requestEntity,
                    String.class
            );
            
            JsonNode rootNode = objectMapper.readTree(response.getBody());
            String responseText = rootNode.path("choices").get(0)
                    .path("message").path("content").asText();
            
            System.out.println("Parsing JSON into GeminiResponseDTO...");
            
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
            System.out.println("Successfully parsed DTO: " + (dto != null));
            
        } catch (org.springframework.web.client.HttpStatusCodeException e) {
            System.out.println("API Error: " + e.getStatusCode());
            System.out.println("Error Body: " + e.getResponseBodyAsString());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
