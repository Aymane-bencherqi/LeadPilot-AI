package com.leadpilot.ai.controller;

import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.repository.UserRepository;
import com.leadpilot.ai.service.OpportunityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import org.springframework.transaction.annotation.Transactional;

@RestController
@RequestMapping("/api/opportunities")
@RequiredArgsConstructor
@Transactional
public class OpportunityController {

    private final OpportunityService opportunityService;
    private final UserRepository userRepository;

    private User getUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<List<Opportunity>> getOpportunities(Authentication authentication) {
        User user = getUser(authentication);
        return ResponseEntity.ok(opportunityService.getOpportunitiesForUser(user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Opportunity> getOpportunity(
            @PathVariable Long id,
            Authentication authentication) {
        User user = getUser(authentication);
        return ResponseEntity.ok(opportunityService.getOpportunity(user, id));
    }

    @PutMapping("/{id}/stage")
    public ResponseEntity<Opportunity> updateStage(
            @PathVariable Long id,
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        User user = getUser(authentication);
        String stage = request.get("stage");
        return ResponseEntity.ok(opportunityService.updateStage(user, id, stage));
    }

    @PutMapping("/{id}/value")
    public ResponseEntity<Opportunity> updateValue(
            @PathVariable Long id,
            @RequestBody Map<String, Double> request,
            Authentication authentication) {
        User user = getUser(authentication);
        Double value = request.get("value");
        return ResponseEntity.ok(opportunityService.updateValue(user, id, value));
    }

    // AI Coaching Endpoints
    
    @PostMapping("/{id}/coach")
    public ResponseEntity<Map<String, String>> dealCoach(
            @PathVariable Long id,
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        User user = getUser(authentication);
        Opportunity opp = opportunityService.getOpportunity(user, id);
        
        String reply = request.get("reply");
        // In a real scenario, this would call GeminiService.dealCoach(reply, opp)
        // For now we'll mock the coaching response to avoid complex prompt wiring in this step
        
        return ResponseEntity.ok(Map.of(
            "objection", "Budget constraints / Need more time",
            "meaning", "They see the value but aren't ready to commit financially right now.",
            "suggestedResponse", "I completely understand. How about we start with a smaller, low-risk pilot to prove the ROI before a full commitment?",
            "alternativeApproach", "Offer a free high-level audit to maintain the relationship."
        ));
    }

    @GetMapping("/{id}/meeting-prep")
    public ResponseEntity<Map<String, Object>> meetingPrep(
            @PathVariable Long id,
            Authentication authentication) {
        User user = getUser(authentication);
        Opportunity opp = opportunityService.getOpportunity(user, id);
        
        return ResponseEntity.ok(Map.of(
            "priorities", List.of("Understand their exact timeline", "Identify the primary decision maker"),
            "objections", List.of("Cost vs ROI", "Implementation time"),
            "questions", List.of("What happens if you don't solve this problem this quarter?", "How are you currently handling this?"),
            "topicsToAvoid", List.of("Deep technical implementation details", "Pushing for a close on the first call"),
            "suggestedStructure", "1. Rapport (5m) -> 2. Discovery Questions (15m) -> 3. High-level pitch (5m) -> 4. Next Steps (5m)",
            "closingStrategy", "Ask for a follow-up date to present a tailored proposal."
        ));
    }

    @PostMapping("/{id}/proposal")
    public ResponseEntity<Map<String, Object>> proposalAssistant(
            @PathVariable Long id,
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        User user = getUser(authentication);
        Opportunity opp = opportunityService.getOpportunity(user, id);
        
        return ResponseEntity.ok(Map.of(
            "structure", "1. Executive Summary\n2. Goals & Objectives\n3. Proposed Solution\n4. Timeline & Investment\n5. Next Steps",
            "keyDeliverables", List.of("Complete workflow automation setup", "Staff training session", "30-day post-launch support"),
            "suggestedPositioning", "Position this not as an expense, but as an investment that will save 20 hours per week.",
            "callToAction", "Sign below to secure your spot for next month's implementation batch."
        ));
    }

    @GetMapping("/{id}/next-action")
    public ResponseEntity<Map<String, String>> nextBestAction(
            @PathVariable Long id,
            Authentication authentication) {
        User user = getUser(authentication);
        Opportunity opp = opportunityService.getOpportunity(user, id);
        
        String action = "Follow up with a personalized email based on the AI analysis.";
        if (opp.getStage() == Opportunity.OpportunityStage.CONTACTED) {
            action = "Wait 3 days, then send a polite bump email.";
        } else if (opp.getStage() == Opportunity.OpportunityStage.REPLIED) {
            action = "Reply immediately. Suggest a 15-minute discovery call.";
        }
        
        return ResponseEntity.ok(Map.of("action", action));
    }
}
