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


    @GetMapping("/debug")
    public ResponseEntity<?> debugJackson() {
        try {
            com.leadpilot.ai.dto.LeadDTO l = new com.leadpilot.ai.dto.LeadDTO();
            l.setIndustry("Tech");
            l.setCity("London");
            java.lang.reflect.Method m = com.leadpilot.ai.service.GeminiService.class.getDeclaredMethod("getFallbackMockData", com.leadpilot.ai.dto.LeadDTO.class);
            m.setAccessible(true);
            com.leadpilot.ai.dto.GeminiResponseDTO dto = (com.leadpilot.ai.dto.GeminiResponseDTO) m.invoke(new com.leadpilot.ai.service.GeminiService(null, null, null, null), l);
            String json = new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(dto);
            return ResponseEntity.ok("Blueprint exists in JSON: " + json.contains("clientWinningBlueprint"));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error: " + e.toString() + " Cause: " + e.getCause());
        }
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
