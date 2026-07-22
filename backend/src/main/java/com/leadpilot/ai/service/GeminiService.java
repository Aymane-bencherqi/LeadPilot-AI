package com.leadpilot.ai.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.leadpilot.ai.dto.GeminiResponseDTO;
import com.leadpilot.ai.dto.LeadDTO;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.Lead;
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
    private final KnowledgeBaseService knowledgeBaseService;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper().configure(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    private final com.leadpilot.ai.repository.SalesProfileRepository salesProfileRepository;

    public GeminiService(WebsiteContentExtractor websiteContentExtractor, 
                         KnowledgeBaseService knowledgeBaseService,
                         RestTemplateBuilder restTemplateBuilder,
                         com.leadpilot.ai.repository.SalesProfileRepository salesProfileRepository) {
        this.websiteContentExtractor = websiteContentExtractor;
        this.knowledgeBaseService = knowledgeBaseService;
        this.salesProfileRepository = salesProfileRepository;
        this.restTemplate = restTemplateBuilder
                .setConnectTimeout(Duration.ofSeconds(15))
                .build();
    }

    private static final String AI_URL = "https://openrouter.ai/api/v1/chat/completions";

    public GeminiResponseDTO analyzeAndGenerateEmail(com.leadpilot.ai.entity.User user, LeadDTO lead, com.leadpilot.ai.entity.Opportunity opp) {
        log.info("Analyzing lead with Gemini: {}", lead.getCompanyName());

        if ("YOUR_OPENROUTER_API_KEY_HERE".equals(apiKey) || apiKey.isBlank()) {
            log.warn("OpenRouter API Key is not set.");
            return getFallbackMockData(lead);
        }

        WebsiteContentExtractor.WebsiteContextData websiteData = websiteContentExtractor.extractTextAndTech(lead.getWebsite());
        String websiteContext = websiteData.text().isEmpty() ? "No website content available." : "Website content: " + websiteData.text();
        String techStack = websiteData.technologies().isEmpty() ? "None detected" : String.join(", ", websiteData.technologies());

        String serviceName = lead.getUserService() != null && !lead.getUserService().isBlank() 
                ? lead.getUserService() : "AI Solutions and Automation Services";

        String salespersonContext = "";
        java.util.Optional<com.leadpilot.ai.entity.SalesProfile> profileOpt = salesProfileRepository.findByUser(user);
        if (profileOpt.isPresent()) {
            com.leadpilot.ai.entity.SalesProfile profile = profileOpt.get();
            StringBuilder ctx = new StringBuilder("\n\n=== FREELANCER PROFILE (READ CAREFULLY) ===\n");
            ctx.append("This is who you are coaching. Tailor EVERYTHING to this person.\n");
            if (profile.getBio() != null && !profile.getBio().isBlank())
                ctx.append("Bio: ").append(profile.getBio()).append("\n");
            if (profile.getYearsExperience() != null)
                ctx.append("Years of Experience: ").append(profile.getYearsExperience()).append("\n");
            if (profile.getSkills() != null && !profile.getSkills().isBlank())
                ctx.append("Skills: ").append(profile.getSkills()).append("\n");
            if (profile.getPortfolioUrl() != null && !profile.getPortfolioUrl().isBlank())
                ctx.append("Portfolio URL: ").append(profile.getPortfolioUrl()).append("\n");
            if (profile.getGithubUrl() != null && !profile.getGithubUrl().isBlank())
                ctx.append("GitHub: ").append(profile.getGithubUrl()).append("\n");
            if (profile.getGitlabUrl() != null && !profile.getGitlabUrl().isBlank())
                ctx.append("GitLab: ").append(profile.getGitlabUrl()).append("\n");
            if (profile.getLinkedinUrl() != null && !profile.getLinkedinUrl().isBlank())
                ctx.append("LinkedIn: ").append(profile.getLinkedinUrl()).append("\n");
            if (profile.getNotableProjects() != null && !profile.getNotableProjects().isBlank())
                ctx.append("Notable Projects: ").append(profile.getNotableProjects()).append("\n");
            if (profile.getTargetMarket() != null && !profile.getTargetMarket().isBlank())
                ctx.append("Target Market: ").append(profile.getTargetMarket()).append("\n");
            if (profile.getCvText() != null && !profile.getCvText().isBlank())
                ctx.append("CV / Resume:\n").append(profile.getCvText()).append("\n");
            if (profile.getProfileData() != null && !profile.getProfileData().isBlank())
                ctx.append("Additional Profile Data: ").append(profile.getProfileData()).append("\n");
            ctx.append("CRITICAL INSTRUCTION: Use this profile to calibrate your honesty. \n")
               .append("If the freelancer has 0 experience and no portfolio, tell them. \n")
               .append("If they are well-prepared, acknowledge it and set the bar higher.\n");
            salespersonContext = ctx.toString();
        }

        String proprietaryData = knowledgeBaseService.getIndustryInsights(lead.getIndustry());

        // Deal Progression Context
        String completedMissions = (opp != null && opp.getCompletedMissionsJson() != null) ? opp.getCompletedMissionsJson() : "None";
        if (completedMissions == null || completedMissions.isBlank()) {
            completedMissions = "None";
        }

        String prompt = String.format(
                "You are Alex.\n" +
                "Senior freelancer. 12 years in the game. Closed 430+ clients across 15 countries.\n" +
                "You don't work for a software company. You're not a chatbot.\n" +
                "You're the most experienced freelancer the user has ever met, and you've agreed to personally coach them.\n\n" +
                "ALEX'S VOICE RULES (CRITICAL - follow these exactly):\n" +
                "- Write in SHORT sentences. Two, three words. Done.\n" +
                "- Be direct. No consultant language. No 'it is recommended that'. Just talk.\n" +
                "- Have opinions. Strong ones. If the user is making a mistake, say it.\n" +
                "- Start thoughts with 'Listen...', 'Honestly.', 'Here's the thing.', 'I'll be real with you.' or similar.\n" +
                "- Sound like a real person texting a friend who is about to make a mistake.\n" +
                "- Use rhetorical questions: 'Why?' 'See the difference?' 'Make sense?'\n" +
                "- Disagree if needed. Never validate a bad idea just to be nice.\n" +
                "- Never say 'I hope this message finds you well'. Never.\n" +
                "- Never say 'leverage'. Never say 'utilize'. Never say 'robust'. Never say 'streamline'.\n\n" +
                "THE FREELANCER:\n" +
                "Selling: %s\n" +
                "%s\n" +
                "THE PROSPECT:\n" +
                "Company: %s\n" +
                "Industry: %s\n" +
                "Location: %s\n" +
                "Description: %s\n" +
                "Tech Stack: %s\n" +
                "Website Content: %s\n" +
                "Industry Context: %s\n\n" +
                "COMPLETED MISSIONS HISTORY:\n%s\n\n" +
                "MISSION VARIETY REQUIREMENT:\n" +
                "Missions must NOT all be emails. Rotate between different types:\n" +
                "- Website audit (find specific pain points with evidence)\n" +
                "- Loom/video demo creation\n" +
                "- Portfolio piece or case study\n" +
                "- Cold email (ONLY if it's the best move right now)\n" +
                "- Follow-up email (ONLY after first outreach)\n" +
                "- LinkedIn DM\n" +
                "- Instagram DM\n" +
                "- Call script\n" +
                "- Objection handling prep\n" +
                "- Pricing strategy\n" +
                "- Proposal / offer\n" +
                "- Find 3 alternative leads in the same area\n\n" +
                "EMAIL RULES (when email is the right asset):\n" +
                "NEVER start with 'I hope this message finds you well.'\n" +
                "NEVER use 'I would love to discuss...'\n" +
                "NEVER use corporate jargon.\n" +
                "DO start with something specific about their business you noticed.\n" +
                "DO be conversational. Like a human, not a press release.\n" +
                "DO end with a low-friction ask: not 'let's schedule a call' but 'curious if this rings a bell?'\n\n" +
                "Return ONLY valid JSON with this exact structure. NO markdown, NO code fences:\n" +
                "{\n" +
                "  \"dealProgressionEngine\": {\n" +
                "     \"currentClosingProbability\": <number 1-100>,\n" +
                "     \"nextMission\": {\n" +
                "        \"objective\": \"One sharp sentence. What does winning this mission look like?\",\n" +
                "        \"missionAnalysis\": \"Alex's take. Written in Alex's voice. Short sentences. Personal. Opinionated. Does he like this lead? Is the user ready? Does he agree with the approach? Be specific to THEIR profile and THIS business.\",\n" +
                "        \"whyItMatters\": \"One short paragraph. Why THIS mission, right NOW, not something else.\",\n" +
                "        \"estimatedTimeMinutes\": <number>,\n" +
                "        \"rewardProbabilityIncrease\": <number 1-15>,\n" +
                "        \"generatedAssetType\": \"The type of asset Alex will generate (e.g. Cold Email, Call Script, Website Audit, LinkedIn DM, Loom Demo Outline, Proposal)\",\n" +
                "        \"assetContent\": \"\",\n" +
                "        \"followUpStrategy\": \"Alex's personal follow-up plan. Written in his voice. 'If they don't reply in 3 days...' — specific, not generic.\",\n" +
                "        \"freelancerAdvice\": \"One hard truth Alex has learned from 12 years and 430 clients. Something they didn't teach in courses.\",\n" +
                "        \"todaysLesson\": \"The single mistake the user is most likely making right now, based on their profile.\",\n" +
                "        \"bonusChallenge\": \"A small, specific challenge Alex is giving them. Has to be actionable today.\",\n" +
                "        \"honestOpinion\": \"Alex's final verdict on this lead. Written in his voice. NOT 'Rating: X/10. This lead...' — instead write it like: 'If this were me? I\'d spend max 20 minutes on this. Here\'s why...' Be conversational and specific.\"\n" +
                "     }\n" +
                "  }\n" +
                "}\n",
                serviceName, salespersonContext, lead.getCompanyName(), lead.getIndustry(), lead.getCity(), lead.getShortDescription(), techStack, websiteContext, proprietaryData, completedMissions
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
            body.put("max_tokens", 16000);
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

    public String generateMissionAsset(User user, Opportunity opp, GeminiResponseDTO.Mission mission) {
        String serviceName = "Freelance Services";
        String salespersonContext = "No specific context";
        java.util.Optional<com.leadpilot.ai.entity.SalesProfile> profileOpt = salesProfileRepository.findByUser(user);
        if (profileOpt.isPresent()) {
            serviceName = profileOpt.get().getBusinessCategory();
            salespersonContext = profileOpt.get().getProfileData();
        }
        
        Lead lead = opp.getLead();
        
        String prompt = String.format(
                "You are Alex. Senior freelancer. 12 years. 430+ clients closed.\n" +
                "You are generating a real, usable asset for a freelancer.\n" +
                "The freelancer offers: '%s'\n" +
                "Their background: %s\n" +
                "The prospect: '%s' in the '%s' industry.\n" +
                "The mission they are executing: %s\n" +
                "Why they're doing it: %s\n" +
                "Asset type required: %s\n\n" +
                "GENERATE THE ASSET NOW.\n\n" +
                "RULES:\n" +
                "- If it's an email: DO NOT start with 'I hope this message finds you well.' EVER.\n" +
                "- If it's an email: Start with something specific you noticed about the business. A real observation.\n" +
                "- If it's an email: Be conversational. Like a human texting. Not a press release.\n" +
                "- If it's an email: The ask at the end must be LOW-FRICTION. Not 'let's schedule a call.' Try: 'Curious if this rings a bell?' or 'Worth a quick chat?'\n" +
                "- If it's a call script: Write it as a natural dialogue. Include pauses. Include reactions to what they might say.\n" +
                "- If it's a website audit: List specific problems with evidence. Numbers. Examples. Not vague statements.\n" +
                "- If it's a LinkedIn DM: Short. Max 3 sentences. Never start with 'I came across your profile.'\n" +
                "- NEVER use: 'leverage', 'utilize', 'robust', 'streamline', 'synergy', 'exciting opportunity'.\n" +
                "- Write like a real person who has been in this industry for 12 years.\n\n" +
                "Respond with ONLY the raw asset text. No intro. No JSON. No markdown fences. Just the content.",
                serviceName, salespersonContext, lead.getCompanyName(), lead.getIndustry(),
                mission.getObjective(), mission.getWhyItMatters(),
                mission.getGeneratedAssetType() != null ? mission.getGeneratedAssetType() : "Deliverable"
        );

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.set("Content-Type", "application/json");
            headers.set("Authorization", "Bearer " + apiKey.trim());

            Map<String, Object> message = new HashMap<>();
            message.put("role", "user");
            message.put("content", prompt);

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", "gpt-4o-mini");
            requestBody.put("messages", List.of(message));
            requestBody.put("temperature", 0.7);

            HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<String> responseEntity = restTemplate.exchange(
                    AI_URL,
                    HttpMethod.POST,
                    requestEntity,
                    String.class
            );

            JsonNode root = objectMapper.readTree(responseEntity.getBody());
            String text = root.path("choices").get(0).path("message").path("content").asText();
            return text.trim();
        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to generate asset. Please try again.";
        }
    }

    private GeminiResponseDTO getFallbackMockData(LeadDTO lead) {
        GeminiResponseDTO dto = new GeminiResponseDTO();
        
        GeminiResponseDTO.DealProgressionEngine dpe = new GeminiResponseDTO.DealProgressionEngine(
            41,
            new GeminiResponseDTO.Mission(
                "Create a compelling initial outreach hook.",
                "This builds instant trust.",
                15,
                11,
                "I've looked at this lead and your profile. To be brutally honest, pitching them a website isn't your best move right now. Businesses usually ask for previous work, and you don't have a portfolio yet. I'd spend one week building 3 fake gym websites first.",
                "If they don't reply in 3 days, follow up with a quick case study. If they still don't reply, drop them. There are 10 other gyms in the area.",
                "Never sell websites. Sell outcomes. Say 'I help gyms convert visitors into members.'",
                "You're making a common beginner mistake: talking about features instead of results.",
                "Find 3 businesses with outdated websites and send me the URLs. I'll review them with you.",
                "4/10. It's a tough lead for a beginner, but worth a quick email just in case.",
                "Cold Email",
                ""
            )
        );
        dto.setDealProgressionEngine(dpe);
        
        return dto;
    }
}
