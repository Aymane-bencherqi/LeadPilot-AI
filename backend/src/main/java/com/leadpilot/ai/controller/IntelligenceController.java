package com.leadpilot.ai.controller;

import com.leadpilot.ai.dto.IntelligenceInsightDTO;
import com.leadpilot.ai.dto.OutcomeDTO;
import com.leadpilot.ai.entity.Opportunity;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.repository.UserRepository;
import com.leadpilot.ai.service.IntelligenceService;
import com.leadpilot.ai.service.OpportunityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/intelligence")
@RequiredArgsConstructor
public class IntelligenceController {

    private final IntelligenceService intelligenceService;
    private final OpportunityService opportunityService;
    private final UserRepository userRepository;

    private User getUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PostMapping("/record/{opportunityId}")
    public ResponseEntity<Void> recordOutcome(
            @PathVariable Long opportunityId,
            @RequestBody OutcomeDTO outcomeDTO,
            Authentication authentication) {
        User user = getUser(authentication);
        Opportunity opp = opportunityService.getOpportunity(user, opportunityId);
        
        intelligenceService.recordOutcome(opp, outcomeDTO);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/insights")
    public ResponseEntity<IntelligenceInsightDTO> getInsights(
            @RequestParam String industry,
            Authentication authentication) {
        // Just verify authentication
        getUser(authentication);
        
        return ResponseEntity.ok(intelligenceService.getInsights(industry));
    }
}
