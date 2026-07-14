package com.leadpilot.ai.service;

import com.leadpilot.ai.dto.GeneratedEmailDTO;
import com.leadpilot.ai.dto.LeadAnalysisDTO;

public interface EmailGenerator {
    GeneratedEmailDTO generateColdEmail(LeadAnalysisDTO analysis);
}
