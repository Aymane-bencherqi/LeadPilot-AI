package com.leadpilot.ai.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.leadpilot.ai.dto.LeadDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Primary;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

@Service
@Primary
@Profile("!mock")
@RequiredArgsConstructor
@Slf4j
public class SerpApiLeadProviderImpl implements LeadProvider {

    @Value("${serpapi.api-key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    private static final String SERPAPI_URL = "https://serpapi.com/search.json?engine=google_maps&q={query}&type=search&api_key={apiKey}";

    @Override
    public List<LeadDTO> searchLeads(String product, String industry, String location) {
        log.info("Searching SerpApi for {} in {}", industry, location);
        List<LeadDTO> leads = new ArrayList<>();

        if ("YOUR_SERPAPI_API_KEY_HERE".equals(apiKey) || apiKey.isBlank()) {
            log.warn("SerpApi Key is not set. Returning empty leads.");
            return leads;
        }

        try {
            String query = industry;
            if (location != null && !location.isBlank()) {
                query += " in " + location;
            }

            ResponseEntity<String> response = restTemplate.getForEntity(
                    SERPAPI_URL,
                    String.class,
                    query,
                    apiKey
            );

            JsonNode rootNode = objectMapper.readTree(response.getBody());
            JsonNode localResultsNode = rootNode.get("local_results");

            if (localResultsNode != null && localResultsNode.isArray()) {
                for (JsonNode place : localResultsNode) {
                    String name = place.has("title") ? place.get("title").asText() : "Unknown Company";
                    String address = place.has("address") ? place.get("address").asText() : location;
                    String website = place.has("website") ? place.get("website").asText() : "";
                    String phone = place.has("phone") ? place.get("phone").asText() : "";

                    leads.add(LeadDTO.builder()
                            .companyName(name)
                            .industry(industry)
                            .city(address)
                            .website(website)
                            .shortDescription(phone.isEmpty() ? "No phone available" : "Phone: " + phone)
                            .userService(product)
                            .build());
                }
            }

        } catch (Exception e) {
            log.error("Failed to fetch leads from SerpApi", e);
        }

        return leads;
    }
}
