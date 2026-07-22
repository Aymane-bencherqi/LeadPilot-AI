package com.leadpilot.ai.controller;

import com.leadpilot.ai.config.SalesCategoryConfig;
import com.leadpilot.ai.entity.SalesProfile;
import com.leadpilot.ai.entity.User;
import com.leadpilot.ai.repository.UserRepository;
import com.leadpilot.ai.service.SalesProfileService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class SalesProfileController {

    private final SalesProfileService salesProfileService;
    private final UserRepository userRepository;

    @GetMapping("/classify")
    public ResponseEntity<SalesCategoryConfig.CategoryDefinition> getQuestions(@RequestParam String service) {
        SalesCategoryConfig.CategoryDefinition category = salesProfileService.getQuestionsForService(service);
        return ResponseEntity.ok(category);
    }

    @GetMapping
    public ResponseEntity<?> getProfile(Authentication authentication) {
        if (authentication == null) return ResponseEntity.status(401).build();
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        Optional<SalesProfile> profile = salesProfileService.getProfile(user);
        
        if (profile.isPresent()) {
            return ResponseEntity.ok(profile.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<SalesProfile> saveProfile(
            Authentication authentication,
            @RequestBody ProfileSaveRequest request) {
        if (authentication == null) return ResponseEntity.status(401).build();
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        
        SalesProfile profile = salesProfileService.saveProfile(user, request.getCategoryId(), request.getProfileData());
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/rich")
    public ResponseEntity<SalesProfile> saveRichProfile(
            Authentication authentication,
            @RequestBody SalesProfile request) {
        if (authentication == null) return ResponseEntity.status(401).build();
        User user = userRepository.findByEmail(authentication.getName()).orElseThrow();
        SalesProfile saved = salesProfileService.saveRichProfile(user, request);
        return ResponseEntity.ok(saved);
    }

    @Data
    public static class ProfileSaveRequest {
        private String categoryId;
        private String profileData; // JSON string
    }
}
