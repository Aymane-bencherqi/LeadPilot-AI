package com.leadpilot.ai.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.leadpilot.ai.config.SalesCategoryConfig;
import com.leadpilot.ai.entity.SalesProfile;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.repository.SalesProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SalesProfileService {

    private final SalesProfileRepository salesProfileRepository;
    private final SalesCategoryConfig categoryConfig;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${gemini.api-key}")
    private String geminiApiKey;

    private static final String GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key={apiKey}";

    public Optional<SalesProfile> getProfile(User user) {
        return salesProfileRepository.findByUser(user);
    }

    public SalesProfile saveProfile(User user, String categoryId, String profileData) {
        SalesProfile profile = salesProfileRepository.findByUser(user)
                .orElse(SalesProfile.builder().user(user).build());

        profile.setBusinessCategory(categoryId);
        profile.setProfileData(profileData);
        return salesProfileRepository.save(profile);
    }

    public SalesCategoryConfig.CategoryDefinition getQuestionsForService(String userService) {
        String categoryId = classifyServiceWithGemini(userService);
        return categoryConfig.getCategoryById(categoryId);
    }

    private String classifyServiceWithGemini(String userService) {
        List<SalesCategoryConfig.CategoryDefinition> categories = categoryConfig.getAllCategories();
        
        String categoryOptions = categories.stream()
                .map(c -> "- ID: " + c.getId() + " | Name: " + c.getName())
                .collect(Collectors.joining("\n"));

        String prompt = String.format(
                "You are an expert business classifier.\n" +
                "The user says they sell: \"%s\"\n\n" +
                "Classify this into EXACTLY ONE of the following Category IDs:\n%s\n\n" +
                "Return ONLY the exact Category ID string and nothing else.",
                userService, categoryOptions
        );

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(
                                Map.of("text", prompt)
                        ))
                ),
                "generationConfig", Map.of(
                        "temperature", 0.0,
                        "maxOutputTokens", 50
                )
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(GEMINI_URL, entity, Map.class, geminiApiKey);
            Map<String, Object> responseBody = response.getBody();
            if (responseBody != null && responseBody.containsKey("candidates")) {
                List<Map<String, Object>> candidates = (List<Map<String, Object>>) responseBody.get("candidates");
                if (!candidates.isEmpty()) {
                    Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
                    List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                    if (!parts.isEmpty()) {
                        String result = (String) parts.get(0).get("text");
                        return result.trim().replaceAll("[\"\\n\\r]", "");
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        
        return "general_consulting"; // Fallback
    }
}
