package com.leadpilot.ai.controller;

import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.service.OpportunityService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/demo")
@RequiredArgsConstructor
@Slf4j
public class TrojanDemoController {

    private final OpportunityService opportunityService;

    @PostMapping("/{opportunityId}/track-visit")
    public ResponseEntity<Map<String, String>> trackVisit(@PathVariable Long opportunityId) {
        log.info("TROJAN HORSE TRIGGERED: Visit on opportunity {}", opportunityId);
        // Here we would integrate with an SMS/Notification service to alert the user
        // For now, we simulate it via logs and a simple response
        return ResponseEntity.ok(Map.of("status", "tracked", "message", "User notified"));
    }

    @PostMapping("/{opportunityId}/track-action")
    public ResponseEntity<Map<String, String>> trackAction(@PathVariable Long opportunityId, @RequestBody Map<String, String> actionData) {
        log.info("TROJAN HORSE TRIGGERED: Action '{}' on opportunity {}", actionData.get("action"), opportunityId);
        return ResponseEntity.ok(Map.of("status", "tracked", "message", "User notified of action"));
    }
}
