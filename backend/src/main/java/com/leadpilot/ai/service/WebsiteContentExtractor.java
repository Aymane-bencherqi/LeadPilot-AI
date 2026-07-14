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

    public String extractText(String url) {
        if (url == null || url.isBlank()) {
            return "";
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

            // Extract visible text only (Jsoup text() strips HTML, scripts, styles)
            String text = doc.text();

            if (text.length() > MAX_CHARS) {
                text = text.substring(0, MAX_CHARS);
            }

            return text;
        } catch (Exception e) {
            log.warn("Failed to scrape website {}: {}", url, e.getMessage());
            return "";
        }
    }
}
