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

    @Value("${openrouter.api-key:YOUR_OPENROUTER_API_KEY_HERE}")
    private String openRouterApiKey;

    private static final String AI_URL = "https://openrouter.ai/api/v1/chat/completions";

    public Optional<SalesProfile> getProfile(User user) {
        return salesProfileRepository.findByUser(user);
    }

    public SalesProfile saveProfile(User user, String categoryId, String profileData) {
        SalesProfile profile = salesProfileRepository.findByUser(user)
                .orElse(SalesProfile.builder().user(user).businessCategory(categoryId).profileData("").build());

        profile.setBusinessCategory(categoryId);
        profile.setProfileData(profileData);
        return salesProfileRepository.save(profile);
    }

    public SalesProfile saveRichProfile(User user, SalesProfile data) {
        SalesProfile profile = salesProfileRepository.findByUser(user)
                .orElse(SalesProfile.builder().user(user).businessCategory("general").profileData("").build());

        if (data.getBio() != null)              profile.setBio(data.getBio());
        if (data.getYearsExperience() != null)  profile.setYearsExperience(data.getYearsExperience());
        if (data.getSkills() != null)           profile.setSkills(data.getSkills());
        if (data.getGithubUrl() != null)        profile.setGithubUrl(data.getGithubUrl());
        if (data.getGitlabUrl() != null)        profile.setGitlabUrl(data.getGitlabUrl());
        if (data.getPortfolioUrl() != null)     profile.setPortfolioUrl(data.getPortfolioUrl());
        if (data.getLinkedinUrl() != null)      profile.setLinkedinUrl(data.getLinkedinUrl());
        if (data.getCvText() != null)           profile.setCvText(data.getCvText());
        if (data.getNotableProjects() != null)  profile.setNotableProjects(data.getNotableProjects());
        if (data.getTargetMarket() != null)     profile.setTargetMarket(data.getTargetMarket());
        if (data.getBusinessCategory() != null) profile.setBusinessCategory(data.getBusinessCategory());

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
                "messages", List.of(
                        Map.of("role", "user", "content", prompt)
                ),
                "model", "openai/gpt-4o-mini",
                "temperature", 0.0
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Authorization", "Bearer " + openRouterApiKey);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(AI_URL, entity, Map.class);
            Map<String, Object> responseBody = response.getBody();
            if (responseBody != null && responseBody.containsKey("choices")) {
                List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
                if (!choices.isEmpty()) {
                    Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
                    String result = (String) message.get("content");
                    return result.trim().replaceAll("[\"\\n\\r]", "");
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        
        return "general_consulting"; // Fallback
    }
}
