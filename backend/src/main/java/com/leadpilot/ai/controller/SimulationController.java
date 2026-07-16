package com.leadpilot.ai.controller;

import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.repository.UserRepository;
import com.leadpilot.ai.service.SimulationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/opportunities")
@RequiredArgsConstructor
public class SimulationController {

    private final SimulationService simulationService;
    private final UserRepository userRepository;

    private User getUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PostMapping("/{id}/simulate")
    public ResponseEntity<Map<String, String>> simulateChat(
            @PathVariable Long id,
            @RequestBody List<Map<String, String>> messageHistory,
            Authentication authentication) {
        User user = getUser(authentication);
        String reply = simulationService.generateProspectReply(user, id, messageHistory);
        return ResponseEntity.ok(Map.of("reply", reply));
    }

    @PostMapping("/{id}/simulate/feedback")
    public ResponseEntity<Map<String, Object>> generateFeedback(
            @PathVariable Long id,
            @RequestBody List<Map<String, String>> messageHistory,
            Authentication authentication) {
        User user = getUser(authentication);
        Map<String, Object> feedback = simulationService.generateFeedback(user, id, messageHistory);
        return ResponseEntity.ok(feedback);
    }
}
