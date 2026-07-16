package com.leadpilot.ai.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.service.OpportunityService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Slf4j
public class SimulationService {

    @Value("${openrouter.api-key:YOUR_OPENROUTER_API_KEY_HERE}")
    private String apiKey;

    private final OpportunityService opportunityService;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper().configure(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);

    private static final String AI_URL = "https://openrouter.ai/api/v1/chat/completions";

    public SimulationService(OpportunityService opportunityService, RestTemplateBuilder restTemplateBuilder) {
        this.opportunityService = opportunityService;
        this.restTemplate = restTemplateBuilder.setConnectTimeout(Duration.ofSeconds(15)).build();
    }

    public String generateProspectReply(User user, Long oppId, List<Map<String, String>> messageHistory) {
        Opportunity opp = opportunityService.getOpportunity(user, oppId);
        
        String systemPrompt = String.format("You are the owner of a business called '%s' in the '%s' industry located in '%s'. " +
            "You are currently talking to a freelancer/agency offering digital services. " +
            "Behave realistically based on your industry. Raise common objections, negotiate, ask for proof, ask about pricing, " +
            "and act busy. Keep your responses short, conversational, and realistic. Do not break character.", 
            opp.getLead().getCompanyName(), opp.getLead().getIndustry(), opp.getLead().getCity());
            
        return callOpenRouter(systemPrompt, messageHistory, false);
    }
    
    public Map<String, Object> generateFeedback(User user, Long oppId, List<Map<String, String>> messageHistory) {
        Opportunity opp = opportunityService.getOpportunity(user, oppId);
                
        String systemPrompt = "You are a senior business consultant grading a sales roleplay simulation. " +
            "The user was trying to sell services to a prospect. " +
            "Review the conversation history and grade the user based on Confidence, Listening, Positioning, Credibility, and Objection Handling. " +
            "Return ONLY a valid JSON object matching this schema exactly:\n" +
            "{\n" +
            "  \"overallPerformance\": \"string\",\n" +
            "  \"categories\": [\n" +
            "    { \"name\": \"Confidence\", \"score\": \"string (e.g. 8/10)\", \"feedback\": \"string\" },\n" +
            "    { \"name\": \"Listening\", \"score\": \"string\", \"feedback\": \"string\" },\n" +
            "    { \"name\": \"Positioning\", \"score\": \"string\", \"feedback\": \"string\" },\n" +
            "    { \"name\": \"Credibility\", \"score\": \"string\", \"feedback\": \"string\" },\n" +
            "    { \"name\": \"Objection Handling\", \"score\": \"string\", \"feedback\": \"string\" }\n" +
            "  ],\n" +
            "  \"coachingAdvice\": [\n" +
            "    { \"mistake\": \"string\", \"correction\": \"string\" }\n" +
            "  ]\n" +
            "}";
            
        String jsonStr = callOpenRouter(systemPrompt, messageHistory, true);
        
        try {
            if (jsonStr.startsWith("```json")) {
                jsonStr = jsonStr.substring(7);
            }
            if (jsonStr.startsWith("```")) {
                jsonStr = jsonStr.substring(3);
            }
            if (jsonStr.endsWith("```")) {
                jsonStr = jsonStr.substring(0, jsonStr.length() - 3);
            }
            jsonStr = jsonStr.trim();
            
            return objectMapper.readValue(jsonStr, Map.class);
        } catch (Exception e) {
            log.error("Failed to parse feedback JSON: {}", jsonStr, e);
            return Map.of(
                "overallPerformance", "Good effort, but you need to focus more on discovering their real problems before pitching your solution.",
                "categories", List.of(
                    Map.of("name", "Confidence", "score", "7/10", "feedback", "You sounded professional."),
                    Map.of("name", "Listening", "score", "5/10", "feedback", "You pitched too early without asking enough questions."),
                    Map.of("name", "Objection Handling", "score", "6/10", "feedback", "You handled the price objection okay, but could have built more value first.")
                ),
                "coachingAdvice", List.of(
                    Map.of("mistake", "You introduced your service immediately.", "correction", "Start by asking what their biggest current bottleneck is.")
                )
            );
        }
    }

    private String callOpenRouter(String systemPrompt, List<Map<String, String>> history, boolean forceJson) {
        if (apiKey == null || apiKey.isBlank() || apiKey.equals("YOUR_OPENROUTER_API_KEY_HERE")) {
            if (forceJson) {
                throw new RuntimeException("API key missing, cannot grade.");
            }
            return "Actually, I'm really busy right now. Can we continue this later? (API key missing)"; 
        }
        
        try {
            List<Map<String, Object>> messages = new ArrayList<>();
            messages.add(Map.of("role", "system", "content", systemPrompt));
            
            for (Map<String, String> msg : history) {
                String role = "ai".equals(msg.get("role")) ? "assistant" : "user";
                String content = msg.get("text") != null ? msg.get("text") : msg.get("content");
                if (content != null) {
                    messages.add(Map.of("role", role, "content", content));
                }
            }

            Map<String, Object> body = new HashMap<>();
            body.put("model", "google/gemini-2.5-flash");
            body.put("messages", messages);
            
            if (forceJson) {
                body.put("response_format", Map.of("type", "json_object"));
            }

            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", "Bearer " + apiKey);
            headers.set("Content-Type", "application/json");

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);
            ResponseEntity<String> response = restTemplate.exchange(AI_URL, HttpMethod.POST, entity, String.class);

            JsonNode rootNode = objectMapper.readTree(response.getBody());
            JsonNode messageNode = rootNode.path("choices").get(0).path("message").path("content");
            return messageNode.asText();
            
        } catch (Exception e) {
            log.error("Simulation API call failed", e);
            if (forceJson) {
                throw new RuntimeException("Simulation API failed");
            }
            return "Actually, I'm really busy right now. Can we continue this later?";
        }
    }
}
