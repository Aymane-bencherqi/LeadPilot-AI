package com.leadpilot.ai.controller;

import com.leadpilot.ai.dto.GeneratedEmailDTO;
import com.leadpilot.ai.dto.LeadAnalysisDTO;
import com.leadpilot.ai.dto.LeadDTO;
import com.leadpilot.ai.service.LeadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
public class LeadController {

    private final LeadService leadService;

    @GetMapping("/search")
    public ResponseEntity<List<LeadDTO>> searchLeads(
            @RequestParam String product,
            @RequestParam String industry,
            @RequestParam String location) {
        return ResponseEntity.ok(leadService.searchLeads(product, industry, location));
    }

    @PostMapping("/analyze")
    public ResponseEntity<LeadAnalysisDTO> analyzeLead(
            @RequestBody LeadDTO lead, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(leadService.analyzeLead(email, lead));
    }

    @PostMapping("/analyze/{analysisId}/email")
    public ResponseEntity<GeneratedEmailDTO> generateEmail(@PathVariable Long analysisId) {
        return ResponseEntity.ok(leadService.generateEmail(analysisId));
    }

    @GetMapping("/analyze/{analysisId}")
    public ResponseEntity<LeadAnalysisDTO> getAnalysis(@PathVariable Long analysisId, Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(leadService.getAnalysis(analysisId, email));
    }

    @GetMapping("/history")
    public ResponseEntity<List<LeadAnalysisDTO>> getHistory(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(leadService.getHistory(email));
    }
}
