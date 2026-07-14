package com.leadpilot.ai.config;

import lombok.Data;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Component
public class SalesCategoryConfig {

    @Data
    public static class CategoryDefinition {
        private String id;
        private String name;
        private List<Question> questions;

        public CategoryDefinition(String id, String name, List<Question> questions) {
            this.id = id;
            this.name = name;
            this.questions = questions;
        }
    }

    @Data
    public static class Question {
        private String key;
        private String label;
        private String type; // "text", "number", "url", "boolean"
        private boolean optional;

        public Question(String key, String label, String type, boolean optional) {
            this.key = key;
            this.label = label;
            this.type = type;
            this.optional = optional;
        }
    }

    private final List<CategoryDefinition> categories = Arrays.asList(
            new CategoryDefinition("website_agency", "Website Development & Agency", Arrays.asList(
                    new Question("yearsExperience", "Years of experience", "number", false),
                    new Question("portfolioUrl", "Portfolio URL", "url", true),
                    new Question("avgProjectPrice", "Average project price ($)", "number", false),
                    new Question("typicalClientSize", "Typical client size", "text", false),
                    new Question("mainTech", "Main technologies used", "text", false)
            )),
            new CategoryDefinition("ai_automation", "AI Automation & Chatbots", Arrays.asList(
                    new Question("whatsappAutomation", "Do you offer WhatsApp automation?", "boolean", false),
                    new Question("voiceAi", "Do you offer Voice AI solutions?", "boolean", false),
                    new Question("crmAutomation", "Do you integrate with CRMs?", "boolean", false),
                    new Question("internalWorkflows", "Do you build internal workflows?", "boolean", false),
                    new Question("avgProjectValue", "Average project value ($)", "number", false)
            )),
            new CategoryDefinition("fitness_creator", "Fitness Creator / Influencer", Arrays.asList(
                    new Question("youtubeUrl", "YouTube Channel URL", "url", false),
                    new Question("subscribers", "Subscriber count", "number", false),
                    new Question("monthlyViews", "Average monthly views", "number", false),
                    new Question("audienceCountry", "Main audience country", "text", false),
                    new Question("socialLinks", "Instagram/TikTok links", "text", true)
            )),
            new CategoryDefinition("marketing_agency", "Marketing Agency", Arrays.asList(
                    new Question("servicesOffered", "Main services offered", "text", false),
                    new Question("monthlyRetainers", "Do you offer monthly retainers?", "boolean", false),
                    new Question("industriesServed", "Industries served", "text", false),
                    new Question("teamSize", "Team size", "number", true)
            )),
            new CategoryDefinition("photographer", "Photography / Videography", Arrays.asList(
                    new Question("niche", "Photography niche (e.g., weddings, products)", "text", false),
                    new Question("portfolioUrl", "Portfolio URL", "url", false),
                    new Question("pricing", "Typical pricing packages", "text", false),
                    new Question("equipment", "Specialized equipment", "text", true)
            )),
            new CategoryDefinition("general_consulting", "General Consulting / Other", Arrays.asList(
                    new Question("expertise", "Core area of expertise", "text", false),
                    new Question("targetClient", "Ideal target client", "text", false),
                    new Question("offer", "Main offer or service", "text", false),
                    new Question("experience", "Years of experience", "number", false)
            ))
    );

    private final Map<String, CategoryDefinition> categoryMap;

    public SalesCategoryConfig() {
        this.categoryMap = categories.stream()
                .collect(Collectors.toMap(CategoryDefinition::getId, c -> c));
    }

    public List<CategoryDefinition> getAllCategories() {
        return categories;
    }

    public CategoryDefinition getCategoryById(String id) {
        return categoryMap.getOrDefault(id, categoryMap.get("general_consulting"));
    }
}
