package com.leadpilot.ai.service;

import lombok.extern.slf4j.Slf4j;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class WebsiteContentExtractor {

    private static final int MAX_CHARS = 10000;
    private static final int TIMEOUT_MS = 5000;

    public record WebsiteContextData(String text, java.util.List<String> technologies) {}

    public WebsiteContextData extractTextAndTech(String url) {
        if (url == null || url.isBlank()) {
            return new WebsiteContextData("", java.util.List.of());
        }
        
        // Ensure protocol
        if (!url.startsWith("http")) {
            url = "https://" + url;
        }

        try {
            log.info("Scraping website: {}", url);
            Document doc = Jsoup.connect(url)
                    .userAgent("LeadPilotAI/1.0 Bot")
                    .timeout(TIMEOUT_MS)
                    .get();

            String html = doc.html().toLowerCase();
            java.util.List<String> detected = new java.util.ArrayList<>();
            
            if (html.contains("wp-content") || html.contains("wordpress")) detected.add("WordPress");
            if (html.contains("shopify")) detected.add("Shopify");
            if (html.contains("wix.com")) detected.add("Wix");
            if (html.contains("squarespace")) detected.add("Squarespace");
            
            if (html.contains("fbq(") || html.contains("fbevents.js")) detected.add("Facebook Pixel (Running Ads)");
            else detected.add("NO Facebook Pixel Detected (Missing Retargeting)");
            
            if (html.contains("gtag") || html.contains("google-analytics")) detected.add("Google Analytics");
            if (html.contains("calendly.com")) detected.add("Calendly");
            if (html.contains("stripe.com")) detected.add("Stripe");

            // Extract visible text only (Jsoup text() strips HTML, scripts, styles)
            String text = doc.text();

            if (text.length() > MAX_CHARS) {
                text = text.substring(0, MAX_CHARS);
            }

            return new WebsiteContextData(text, detected);
        } catch (Exception e) {
            log.warn("Failed to scrape website {}: {}", url, e.getMessage());
            return new WebsiteContextData("", java.util.List.of());
        }
    }
}
